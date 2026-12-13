// ============================================================
//  Macabre Cells theme, adapted for Dilara's Revivant logbook
// ============================================================

// ---- Mobile nav toggle ----
const navToggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.menu');
if (navToggle && menu) {
  navToggle.addEventListener('click', () => menu.classList.toggle('open'));
}

// ---- Gentle reveal on load ----
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('shown'), 80 * i);
  });
});

// ============================================================
//  GLITTER ✧･ﾟ
// ============================================================
const GLYPHS = ['✦', '✧', '⋆', '✩', '✳'];  // ✦ ✧ ⋆ ✩ ✳
const GLITTER_COLORS = ['#ffffff', '#e8ffd6', '#d6f5ff', '#d6ffe2', '#fff2b8'];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function makeSparkle(delay) {
  const s = document.createElement('span');
  s.className = 'sparkle';
  s.textContent = pick(GLYPHS);
  s.style.color = pick(GLITTER_COLORS);
  s.style.animationDelay = delay + 's';
  return s;
}

function scatterSparkle(host, delay) {
  const s = makeSparkle(delay);
  s.style.position = 'absolute';
  s.style.left = Math.random() * 90 + 5 + '%';
  s.style.top = Math.random() * 82 + 6 + '%';
  s.style.fontSize = 10 + Math.random() * 12 + 'px';
  host.appendChild(s);
  return s;
}

window.addEventListener('DOMContentLoaded', () => {
  // a twinkling sparkle at each end of every title bar
  document.querySelectorAll('.ms-box > .bar, main section > h2').forEach((bar) => {
    bar.prepend(makeSparkle(0));
    bar.append(makeSparkle(0.8));
  });

  // scatter a few sparkles inside EVERY box
  document.querySelectorAll('.ms-box, main section, .banner').forEach((box) => {
    const n = box.classList.contains('banner') ? 16 : 4;
    for (let i = 0; i < n; i++) scatterSparkle(box, Math.random() * 1.8);
  });

  // full-page glitter field behind the content (shows through the green gaps)
  const field = document.createElement('div');
  field.className = 'glitter-field';
  for (let i = 0; i < 60; i++) scatterSparkle(field, Math.random() * 2);
  document.body.appendChild(field);

  // two glittering marquees: the project under the header, me above the footer.
  // The text is written twice and slides left by exactly one copy, so it loops
  // seamlessly and is on screen from the first frame.
  function addMarquee(msg, where, reverse) {
    if (!where) return;
    const marquee = document.createElement('div');
    marquee.className = 'marquee' + (reverse ? ' reverse' : '');
    const span = document.createElement('span');
    span.textContent = msg + msg;
    marquee.append(span);
    where(marquee);
    span.style.animationDuration = (span.offsetWidth / 2 / 40) + 's';   // ~40px per second
  }
  const header = document.querySelector('.site-header');
  const footer = document.querySelector('.site-footer');
  addMarquee(' ✧ﾟ・ revivant ・ﾟ✧ walking back into places that are gone ✦ rebuilt from old photos and videos ✧ every splat a fragment of memory ✦ only what the photos show, gaps left honest ✧ SAM masks · diffusion inpainting · gaussian splatting ✦ one GPU, many ghosts ✧ ',
    header && (m => header.insertAdjacentElement('afterend', m)));
  addMarquee(' ✝ green hair, black heart ✦ headphones on, world off ✧ coding by candlelight ✦ kuromi supremacy ✧ poems in one drawer, python in the other ✦ 100 years old and still debugging ✧ VRAM is a state of mind ✦ haunting old houses, the nice way ✧ ',
    footer && (m => footer.insertAdjacentElement('beforebegin', m)), true);
});

// ---- Sparkle cursor trail ----
let lastSparkle = 0;
document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastSparkle < 55) return;   // throttle
  lastSparkle = now;
  const s = document.createElement('span');
  s.className = 'sparkle-trail';
  s.textContent = pick(GLYPHS);
  s.style.color = pick(GLITTER_COLORS);
  s.style.left = e.clientX + 'px';
  s.style.top = e.clientY + 'px';
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
});

// ---- Sparkles for logbook entries (they are rendered after page load) ----
window.onLogRendered = (host) => {
  host.querySelectorAll('.ms-box').forEach((box) => {
    const bar = box.querySelector('.bar');
    if (bar) { bar.prepend(makeSparkle(0)); bar.append(makeSparkle(0.8)); }
    for (let i = 0; i < 4; i++) scatterSparkle(box, Math.random() * 1.8);
  });
};
