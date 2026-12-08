const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d', { alpha: false });


const ramp = ' .:-=+*#%@';
const rampMax = ramp.length - 1;
const shades = ['#2a2a2a', '#6e6e6e', '#bdbdbd', '#ffffff'];

let cols = 0;
let rows = 0;
let cell = 13;
let w = 0;
let h = 0;
let resizeTimer = null;
let t = 0;
let lastFrame = 0;
const frameGap = 1000 / 36; 

function applyFont() {
    ctx.font = `${cell}px 'Fragment Mono', ui-monospace, Menlo, Consolas, monospace`;
    ctx.textBaseline = 'top'
}

function setupGrid() {
  w = window.innerWidth;
  h = window.innerHeight;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  cell = w < 640 ? 15 : 13;
  cols = Math.ceil(w / cell);
  rows = Math.ceil(h / cell);
  
  applyFont();
  renderWave(t);
}

function renderWave(time) {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);

  let prevShade = -1;

  for (let y = 0; y < rows; y++) {
    const ny = y / rows;
    const py = y * cell;

    for (let x = 0; x < cols; x++) {
      const nx = x / cols;

      const topEdge =
        0.14 +
        Math.sin(nx * 5.2 + time * 0.6) * 0.055 +
        Math.cos(nx * 2.8 - time * 0.35) * 0.035;

      if (ny < topEdge) continue;

      const w1 = Math.sin(nx * 7.5 + time * 0.85 + Math.sin(ny * 4.5 - time * 0.4) * 1.4);
      const w2 = Math.cos(ny * 10.0 - time * 0.65 + Math.sin(nx * 4.0 + time * 0.3) * 1.6);
      const val = (w1 * 0.55 + w2 * 0.45 + 1) * 0.5;

      const idx = Math.min(rampMax, Math.floor(val * ramp.length));
      if (idx <= 0) continue;

      const s = idx <= 2 ? 0 : idx <= 4 ? 1 : idx <= 6 ? 2 : 3;
      if (s !== prevShade) {
        ctx.fillStyle = shades[s];
        prevShade = s;
      }

      ctx.fillText(ramp[idx], x * cell, py);
    }
  }
}

function loop(now) {
  requestAnimationFrame(loop);

  if (document.hidden) return;
  if (lastFrame && now - lastFrame < frameGap) return;

  lastFrame = now;
  t += 0.03;
  renderWave(t);
}

window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(setupGrid, 120);
});

setupGrid();
requestAnimationFrame(loop);

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(applyFont);
}