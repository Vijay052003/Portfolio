
// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const dot = document.getElementById('cursorDot');
let mx = 0, my = 0, cx = 0, cy = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animCursor() {
  cx += (mx - cx) * 0.12;
  cy += (my - cy) * 0.12;
  cursor.style.left = cx + 'px';
  cursor.style.top = cy + 'px';
  dot.style.left = mx + 'px';
  dot.style.top = my + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

// ===== HERO CANVAS — GRID FIELD =====
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const COLS = 40, ROWS = 20;
let grid = [];
for (let r = 0; r < ROWS; r++) {
  grid[r] = [];
  for (let c = 0; c < COLS; c++) {
    grid[r][c] = { v: Math.random(), s: Math.random() * 0.005 + 0.001 };
  }
}

let mouseGridX = -1, mouseGridY = -1;
canvas.addEventListener('mousemove', e => {
  const rect = canvas.getBoundingClientRect();
  mouseGridX = Math.floor((e.clientX - rect.left) / (canvas.width / COLS));
  mouseGridY = Math.floor((e.clientY - rect.top) / (canvas.height / ROWS));
});

function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const cw = canvas.width / COLS;
  const ch = canvas.height / ROWS;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      grid[r][c].v += grid[r][c].s;
      if (grid[r][c].v > 1 || grid[r][c].v < 0) grid[r][c].s *= -1;
      const dist = Math.sqrt((c - mouseGridX) ** 2 + (r - mouseGridY) ** 2);
      const boost = mouseGridX >= 0 ? Math.max(0, 1 - dist / 6) * 0.6 : 0;
      const alpha = (grid[r][c].v * 0.15 + boost) * 0.9;
      ctx.fillStyle = `rgba(10,10,10,${alpha})`;
      ctx.fillRect(c * cw + cw * 0.3, r * ch + ch * 0.3, cw * 0.4, ch * 0.4);
    }
  }
  requestAnimationFrame(drawGrid);
}
drawGrid();

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  '.exp-block, .proj-row, .stack-col, .lead-block, .contact-main, .hstat'
);
revealEls.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), i * 80);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

revealEls.forEach(el => io.observe(el));

// ===== NAV HIGHLIGHT ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-right a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--red)' : '';
  });
});

// ===== PROJ ROW HOVER TILT =====
document.querySelectorAll('.proj-row').forEach(row => {
  row.addEventListener('mousemove', e => {
    const rect = row.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    row.style.transform = `perspective(1200px) rotateY(${x * 1.5}deg)`;
  });
  row.addEventListener('mouseleave', () => {
    row.style.transform = '';
  });
});
