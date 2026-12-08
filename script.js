const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d', { alpha: false});

let cols = 0;
let rows = 0;
let cell = 14;
let resizeTimer = null;

function setupGrid() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = w < 640 ? 15 : 13;
    cols = Math.ceil(w / cell);
    rows = Math.ceil(h / cell);

    ctx.font = `${cell}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.textBaseline = 'top';

    drawBaseGrid();

}
function drawBaseGrid(){
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            ctx.fillText('-', x * cell, y * cell);
        }
    }
}
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setupGrid, 120);
});
setupGrid();