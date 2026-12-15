"""Render the site's original instrumental track. Requires NumPy, SciPy and FFmpeg."""
from pathlib import Path
from subprocess import run
import numpy as np
from scipy import signal

assets = Path(__file__).resolve().parents[1] / 'dist' / 'assets'
rate = 32000
rng = np.random.default_rng(245)
tau = np.pi*2

def tone(note, length, part):
    t = np.arange(int(length*rate))/rate
    hertz = 440*2**((note-69)/12)
    angle = tau*hertz*t
    if part == 'pad':
        wave = (np.sin(angle*.998)+np.sin(angle*1.002)+.23*np.sin(angle*2))*.44
        envelope = np.sin(np.pi*t/length)**1.6
    elif part == 'bass':
        wave = np.sin(angle)+.33*np.sin(angle*2)
        envelope = (1-np.exp(-t*32))*np.exp(-t*.91)
    else:
        phase = angle + .4*np.sin(angle*2.003)*np.exp(-t*10)
        wave = (.7*np.sin(phase)+.27*np.sin(angle*1.001)
            +.32*np.sin(2.001*angle)*np.exp(-t*3)
            +.13*np.sin(3.004*angle)*np.exp(-t*4)
            +.07*np.sin(5.01*angle)*np.exp(-t*12))
        envelope = (1-np.exp(-t*195))*np.exp(-t*1.15)
    return wave*envelope*np.minimum(1,(length-t)*7)

def render(name, bpm, chords, tune, drums):
    b = 60/bpm
    mix = np.zeros((int(rate*(b*64+4)),2))
    def add(t, wave, volume, pan=0):
        i = max(int(t*rate),0)
        n = len(mix[i:i+len(wave)])
        mix[i:i+n,:] += (volume*wave[:n])[:,None]*np.array([1-pan,1+pan])
    for k in range(16):
        chord = chords[k%len(chords)]
        start = k*4*b+.32
        for j,note in enumerate(chord[1:]):
            pan = (j-1.5)*.22
            add(start-.2,tone(note,6*b,'pad'),.064,pan)
            add(start+j*.051,tone(note,4.1,'keys'),.116,pan)
            if k>2:
                add(start+(2.1+j*.49)*b,tone(note,2.4,'keys'),.072,-pan)
        add(start,tone(chord[0],3.8*b,'bass'),.189)
        if k%4==2:
            add(start+3*b,tone(chord[0]+7,1.7*b,'bass'),.1)
        for step,note in enumerate(tune[k%len(tune)]):
            if not note: continue
            if k>=8 and step==0: note-=12
            delay = step*.5*b + (.045 if step%2 else 0)+rng.uniform(0,.015)
            add(start+delay,tone(note,3,'keys'),rng.uniform(.147,.192),rng.uniform(-.26,.24))
        if drums and 1<k<15:
            t = np.arange(rate//3)/rate
            kick = np.sin(tau*(49*t-2*np.exp(-t*34)))*np.exp(-t*17)
            add(start,kick,.155)
            add(start+2.54*b,kick,.082)
            noise = rng.normal(size=len(t))
            snare = signal.sosfilt(signal.butter(2,3200,fs=rate,output='sos'),noise)
            add(start+2*b,snare*np.exp(-t*27),.065,.13)
            hat = signal.sosfilt(signal.butter(3,7600,'high',fs=rate,output='sos'),noise)
            for j in range(8):
                add(start+(j*.5+.045*(j%2))*b,hat*np.exp(-t*60),.018+.007*(j%2),-.23)
    for ch in range(2):
        dry = mix[:,ch].copy()
        impulse_t = np.arange(2*rate)/rate
        ir = rng.normal(size=len(impulse_t))*np.exp(-impulse_t*3)*.004
        ir[:900] = 0
        mix[:,ch] += signal.oaconvolve(dry,ir)[:len(dry)]
        for n in (1,2,3):
            mix[:,ch] += np.roll(dry,int((.73+ch*.03)*b*n*rate))*(.21**n)
    t = np.arange(len(mix))/rate
    mix *= np.minimum(1,np.minimum(t*3,(t[-1]-t)/4))[:,None]
    mix = np.tanh(mix*1.5)
    mix *= .74/np.abs(mix).max()
    run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(rate),'-ac','2',
         '-i','-','-b:a','112k','-metadata','title='+name.title(),str(assets/(name+'.mp3'))],
        input=mix.astype('<f4').tobytes(),check=True)

render('afterglow',73,[
 [41,53,57,60,64],[40,52,55,59,62],[38,50,53,57,60],[43,53,57,60,62],
 [41,53,57,60,64],[40,52,55,59,62],[45,52,55,59,60],[36,52,55,59,62]],
 [[0,0,72,71,69,0,67,0],[0,64,0,0,0,0,67,71],[69,0,0,0,65,0,64,0],[62,0,0,0,0,0,0,0],
  [0,64,67,69,72,0,74,0],[71,0,67,0,0,0,0,64],[0,0,64,67,69,0,72,0],[67,0,0,0,0,0,0,0]],True)
