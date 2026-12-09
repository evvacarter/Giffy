const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d', { alpha: false });
const modeBtn = document.getElementById('modeBtn');
const dots = document.querySelectorAll('.dot');


const ramp = ' .:-=+*#%@';
const rampMax = ramp.length - 1;

const palettes = {
  white: ['#383838', '#7a7a7a', '#c4c4c4', '#ffffff'],
  green: ['#0b3b29', '#148058', '#22c58b', '#a7f3d0'],
  amber: ['#452006', '#9a4a0a', '#e5850b', '#fde68a']
};

let shades = palettes.white;

let cols = 0;
let rows = 0;
let cell = 13;
let w = 0;
let h = 0;
let resizeTimer = null;
let t = 0;
let lastFrame = 0;
const frameGap = 1000 / 36; 
let mode = 0;

const ptr = {
  x: -999,
  y: -999,
  tx: -999, 
  ty: -999,
  force: 0,
  active: false
};
let brushR = 110;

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
  brushR = w < 640 ? 85 : 120;
  cols = Math.ceil(w / cell);
  rows = Math.ceil(h / cell);
  
  applyFont();
  patterns[mode](t);
}

function renderWave(time) {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);

  let prevShade = -1;
  const useBrush = ptr.force > 0.01;
  const rSq = brushR * brushR;

  for (let y = 0; y < rows; y++) {
    const ny = y / rows;
    const py = y * cell;

    const dy = py - ptr.y;
    const rowHit = useBrush && dy * dy < rSq;

    for (let x = 0; x < cols; x++) {
      const nx = x / cols;

      const topEdge =
        0.14 +
        Math.sin(nx * 5.2 + time * 0.6) * 0.055 +
        Math.cos(nx * 2.8 - time * 0.35) * 0.035;

      if (ny < topEdge) continue;

      const w1 = Math.sin(nx * 7.5 + time * 0.85 + Math.sin(ny * 4.5 - time * 0.4) * 1.4);
      const w2 = Math.cos(ny * 10.0 - time * 0.65 + Math.sin(nx * 4.0 + time * 0.3) * 1.6);
      let val = (w1 * 0.55 + w2 * 0.45 + 1) * 0.5;

      if (rowHit) {
        const dx = x * cell - ptr.x;
        const dSq = dx * dx + dy * dy;
        if (dSq < rSq) {
          val *= 1 - (1 - dSq / rSq) * ptr.force * 1.2;
          if (val <= 0.04) continue;
        }
      }

      const idx = Math.min(rampMax, Math.floor(val * ramp.length));
      if (idx <= 0) continue;

      const s = idx <= 2 ? 0 : idx <= 5 ? 1 : idx <= 7 ? 2 : 3;
      if (s !== prevShade) {
        ctx.fillStyle = shades[s];
        prevShade = s;
      }

      ctx.fillText(ramp[idx], x * cell, py);
    }
  }
}

function renderAurora(time) {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);

  let prevShade = -1;
  const useBrush = ptr.force > 0.01;
  const rSq = brushR * brushR;

  for (let y = 0; y < rows; y++) {
    const ny = y / rows;
    const py = y * cell;

    const dy = py - ptr.y;
    const rowHit = useBrush && dy * dy < rSq;

    for (let x = 0; x < cols; x++) {
      const nx = x / cols;

      const d = nx + ny;
      const a = nx - ny;

      const warp =
        Math.sin(a * 3.4 - time * 0.55) * 0.28 +
        Math.cos(d * 2.6 + time * 0.35) * 0.15;

      const band = Math.sin((d + warp) * 5.6 - time * 0.65);
      const silk = Math.cos(a * 4.2 + warp * 2.8 - time * 0.45);
      let val = (band * 0.64 + silk * 0.36 + 1) * 0.5;

      const rift = Math.abs((d - 1.0) + Math.sin(a * 2.4 - time * 0.4) * 0.11);
      if (rift < 0.085) {
        val *= rift / 0.085;
      }

      if (val < 0.22) continue;
      val = (val - 0.22) / 0.78;

      if (rowHit) {
        const dx = x * cell - ptr.x;
        const dSq = dx * dx + dy * dy;
        if (dSq < rSq) {
          val *= 1 - (1 - dSq / rSq) * ptr.force * 1.2;
          if (val <= 0.04) continue;
        }
      }

      const idx = Math.min(rampMax, Math.floor(val * ramp.length));
      if (idx <= 0) continue;

      const s = idx <= 2 ? 0 : idx <= 5 ? 1 : idx <= 7 ? 2 : 3;
      if (s !== prevShade) {
        ctx.fillStyle = shades[s];
        prevShade = s;
      }

      ctx.fillText(ramp[idx], x * cell, py);
    }
  }
}
const patterns = [renderWave, renderAurora];

function onPointerMove(e) {
  if (e.target && e.target.closest('.dock')) return;

  if (!ptr.active && ptr.force < 0.05) {
    ptr.x = e.clientX;
    ptr.y = e.clientY;
  }
  ptr.tx = e.clientX;
  ptr.ty = e.clientY;
  ptr. active = true;
}

function onPointerEnd(){
  ptr.active = false;
}

window.addEventListener('pointerdown', onPointerMove, { passive: true});
window.addEventListener('pointermove', onPointerMove, { passive: true});
window.addEventListener('pointerup', onPointerEnd);
window.addEventListener('pointercancel', onPointerEnd);
document.addEventListener('pointerleave', onPointerEnd);

function setTheme(name) {
  if (!palettes[name]) return;
  shades = palettes[name];
  dots.forEach((btn) => {
    btn.classList.toggle('on', btn.dataset.t === name);
  });

  try {
    localStorage.setItem('giffy-theme', name);
  } catch(_) {}
  if (w && h ) patterns[mode](t);
}
dots.forEach((btn) => {
  btn.addEventListener('click', () => setTheme(btn.dataset.t));
});

function togglePattern() {
  mode = (mode + 1) % patterns.length;
  if (modeBtn) modeBtn.classList.toggle('alt', mode === 1);
  patterns[mode](t);
}

if (modeBtn) {
  modeBtn.addEventListener('click', togglePattern);
}

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    togglePattern();
  }
  
  if (e.key === '1') setTheme('white');
  if (e.key === '2') setTheme('green');
  if (e.key === '3') setTheme('amber');

});

function loop(now) {
  requestAnimationFrame(loop);

  if (document.hidden) return;
  if (lastFrame && now - lastFrame < frameGap) return;

  lastFrame = now;
  t += 0.03;
  if (ptr.active) {
    ptr.x += (ptr.tx - ptr.x) * 0.28;
    ptr.y += (ptr.ty - ptr.y) * 0.28;
    ptr.force += (1 - ptr.force) * 0.24;
  } else if (ptr.force > 0.01) {
    ptr.force *= 0.86;
    if (ptr.force < 0.01) ptr.force = 0;
  }
  patterns[mode](t);
}

window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(setupGrid, 120);
});

try {
  const saved = localStorage.getItem('giffy-theme');
  if (saved && palettes[saved]) setTheme(saved); 
} catch(_) {}

setupGrid();
requestAnimationFrame(loop);

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(applyFont);
}