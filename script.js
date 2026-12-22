// =========================================================
// Sanjeevani Barua – portfolio scripts
// =========================================================
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Split section titles into letters (they rise one by one) ----------
document.querySelectorAll('.split').forEach(el => {
  const text = el.textContent;
  el.textContent = '';
  [...text].forEach((ch, i) => {
    const s = document.createElement('span');
    s.className = 'ch';
    s.style.setProperty('--i', i);
    s.textContent = ch === ' ' ? '\u00A0' : ch;
    el.appendChild(s);
  });
});

// ---------- Side dots, built from the sections ----------
const sections = [...document.querySelectorAll('main section')];
const dots = document.querySelector('.side-dots');
sections.forEach(sec => {
  const a = document.createElement('a');
  a.href = '#' + sec.id;
  a.innerHTML = `<em>${sec.dataset.label}</em><i></i>`;
  dots.appendChild(a);
});

// ---------- Small stagger for items in the same group ----------
document.querySelectorAll('.project-grid, .timeline, .hobby-grid, .gallery, .cert-list, .skills').forEach(group => {
  [...group.children].forEach((child, i) => child.style.setProperty('--delay', (i * 0.1) + 's'));
});
// gallery photos sit slightly tilted, like prints on a wall
const tilts = [-2, 1.5, -1, 2, -1.5, 1, -2.5, 1.8, -0.8];
document.querySelectorAll('.gallery figure').forEach((f, i) => f.style.setProperty('--tilt', tilts[i % tilts.length] + 'deg'));

// ---------- Reveal on scroll ----------
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom, .timeline, .section-title')
  .forEach(el => revealObserver.observe(el));
// photos are revealed together when the gallery comes into view (one after another)
const galleryObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.querySelectorAll('.reveal-photo').forEach(f => f.classList.add('show')); galleryObserver.unobserve(e.target); }
  });
}, { threshold: 0.05 });
document.querySelectorAll('.gallery').forEach(g => galleryObserver.observe(g));

// Whole sections settle in as they arrive
if (!calm) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('pre'); sectionObserver.unobserve(e.target); } });
  }, { threshold: 0.06 });
  sections.slice(1).forEach(sec => {
    const r = sec.getBoundingClientRect();
    if (r.top > window.innerHeight) { sec.classList.add('pre'); sectionObserver.observe(sec); }
  });
}

// ---------- Progress bar + current section in menu and dots ----------
const progress = document.getElementById('progress');
const menuLinks = [...document.querySelectorAll('.nav nav a'), ...dots.querySelectorAll('a')];
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (window.scrollY / max * 100) + '%';
  let current = sections[0].id;
  sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - window.innerHeight * 0.4) current = sec.id; });
  menuLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', onScroll, { passive: true });
// the little "scroll" hint disappears once you start scrolling
const cue = document.querySelector('.scroll-cue');
window.addEventListener('scroll', () => cue && cue.classList.toggle('hide', window.scrollY > 60), { passive: true });
onScroll();

// ---------- Curtain transition when jumping to a section ----------
const curtain = document.getElementById('curtain');
const curtainLabel = document.getElementById('curtain-label');
let busy = false;
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target || calm || busy) return;          // normal smooth scroll if animations are off
    e.preventDefault();
    busy = true;
    curtainLabel.textContent = target.dataset.label || '';
    curtain.className = 'in';
    setTimeout(() => {
      target.classList.remove('pre');
      window.scrollTo({ top: target.offsetTop - 70, behavior: 'instant' });
      curtain.className = 'out';
      setTimeout(() => { curtain.className = ''; busy = false; }, 550);
    }, 480);
  });
});

// ---------- Typing effect (EDIT these words) ----------
const roles = ['data scientist.', 'security enthusiast.', 'problem solver.', 'runner.', 'animal lover.', 'curious learner.'];
const typed = document.getElementById('typed');
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; setTimeout(type, 70 + Math.random() * 60); }
  else if (!deleting) { deleting = true; setTimeout(type, 1600); }
  else if (c > 0) { c--; setTimeout(type, 35); }
  else { deleting = false; r = (r + 1) % roles.length; setTimeout(type, 300); }
}
if (calm) typed.textContent = roles[0]; else setTimeout(type, 900);

// ---------- Moving dots behind the hero ----------
const cv = document.getElementById('constellation'), ctx = cv.getContext('2d');
let pts = [], W, H;
const mouse = { x: -999, y: -999 };
function size() {
  W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight;
  pts = Array.from({ length: Math.min(70, Math.floor(W / 18)) }, () => ({
    x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
  }));
}
function draw() {
  ctx.clearRect(0, 0, W, H);
  pts.forEach((d, i) => {
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > W) d.vx *= -1;
    if (d.y < 0 || d.y > H) d.vy *= -1;
    ctx.fillStyle = 'rgba(45,212,191,.6)';
    ctx.beginPath(); ctx.arc(d.x, d.y, 1.8, 0, Math.PI * 2); ctx.fill();
    for (let j = i + 1; j < pts.length; j++) {
      const e = pts[j], dist = Math.hypot(d.x - e.x, d.y - e.y);
      if (dist < 120) { ctx.strokeStyle = `rgba(45,212,191,${.18 * (1 - dist / 120)})`; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(e.x, e.y); ctx.stroke(); }
    }
    const md = Math.hypot(d.x - mouse.x, d.y - mouse.y);
    if (md < 160) { ctx.strokeStyle = `rgba(45,212,191,${.35 * (1 - md / 160)})`; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
  });
  requestAnimationFrame(draw);
}
size(); window.addEventListener('resize', size);
if (!calm) draw();
cv.parentElement.addEventListener('mousemove', e => { const b = cv.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
cv.parentElement.addEventListener('mouseleave', () => { mouse.x = mouse.y = -999; });

// ---------- Soft glow following the mouse ----------
const glow = document.getElementById('glow');
window.addEventListener('mousemove', e => { glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`; glow.style.opacity = 1; });

// ---------- Project tiles tilt towards the mouse ----------
if (!calm) document.querySelectorAll('.project').forEach(card => {
  card.addEventListener('mousemove', e => {
    const b = card.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
});

// ---------- Gallery lightbox ----------
const figures = [...document.querySelectorAll('.gallery figure')];
const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lb-img'), lbCap = document.getElementById('lb-cap');
let idx = 0;
function openLb(i) {
  idx = (i + figures.length) % figures.length;
  const img = figures[idx].querySelector('img');
  lbImg.src = img.src; lbImg.alt = img.alt;
  lbCap.textContent = figures[idx].querySelector('figcaption').textContent;
  lbImg.style.animation = 'none'; lbImg.offsetHeight; lbImg.style.animation = '';
  lb.classList.add('open');
}
figures.forEach((f, i) => f.addEventListener('click', () => openLb(i)));
document.getElementById('lb-close').onclick = () => lb.classList.remove('open');
document.getElementById('lb-prev').onclick = () => openLb(idx - 1);
document.getElementById('lb-next').onclick = () => openLb(idx + 1);
lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') lb.classList.remove('open');
  if (e.key === 'ArrowRight') openLb(idx + 1);
  if (e.key === 'ArrowLeft') openLb(idx - 1);
});
