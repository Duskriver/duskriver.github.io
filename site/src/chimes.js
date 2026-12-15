// Paper rustle on the wrist movement, then a single snap and a short
// glass harmonic timed to the actual photo change.
export function chimes(context) {
  let noise, output;
  return function play(cue) {
    const a = context();
    if (!a || cue === 'mute') {
      if (output) {
        output.gain.setTargetAtTime(0, output.context.currentTime, 0.009);
        output = null;
      }
      return;
    }
    if (!output) {
      output = a.createGain();
      output.connect(a.destination);
    }
    const at = a.currentTime;
    if (!noise) {
      noise = a.createBuffer(1, a.sampleRate, a.sampleRate);
      const samples = noise.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    function voice(source, delay, attack, decay, level, from, to, sweep, q) {
      const start = at + delay;
      const gain = a.createGain();
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(level, start + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + decay);
      let pitch;
      if (q) {
        source.buffer = noise;
        const filter = a.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.value = q;
        pitch = filter.frequency;
        source.connect(filter).connect(gain);
      } else {
        pitch = source.frequency;
        source.connect(gain);
      }
      pitch.setValueAtTime(from, start);
      pitch.exponentialRampToValueAtTime(to, start + sweep);
      gain.connect(output);
      source.start(start);
      source.stop(start + decay);
    }
    if (cue === 'flutter') {
      voice(a.createBufferSource(), 0, 0.05, 0.21, 0.081, 690, 2570, 0.13, 1.05);
      voice(a.createBufferSource(), 0.115, 0.064, 0.23, 0.093, 2150, 670, 0.16, 1.18);
      return;
    }
    if (cue === 'snap') {
      voice(a.createOscillator(), 0, 0.003, 0.19, 0.117, 370, 108, 0.069);
      voice(a.createBufferSource(), 0, 0.002, 0.107, 0.19, 2950, 760, 0.065, 0.95);
      voice(a.createBufferSource(), 0.005, 0.014, 0.235, 0.24, 1260, 430, 0.1, 1.55);
      voice(a.createOscillator(), 0.02, 0.007, 0.68, 0.034, 1056, 1046.5, 0.045);
      voice(a.createOscillator(), 0.042, 0.009, 0.44, 0.014, 1575, 1568, 0.05);
      return;
    }
    const lift = cue === 'lift';
    voice(a.createBufferSource(), 0, 0.157, 0.45, 0.075, lift ? 380 : 2300, lift ? 3200 : 260, 0.45, 1.8);
    const notes = lift ? [261.625, 392] : [440, 329.625];
    notes.forEach((hz, i) =>
      voice(
        a.createOscillator(),
        0.045 + i * 0.082,
        0.021,
        lift ? 1.45 : 0.76,
        0.024 / (1 + i * 0.45),
        hz,
        hz,
        0.01
      )
    );
  };
}
