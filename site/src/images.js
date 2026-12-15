// A file URL has an opaque origin. Load the embedded images once so local
// textures can be uploaded without tainting either WebGL or the CRT canvas.
export const offline =
  location.protocol !== 'file:'
    ? Promise.resolve(null)
    : new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'offline.js';
        script.onload = () => resolve(window.portfolioImages);
        script.onerror = () => resolve(null);
        document.head.append(script);
      });
