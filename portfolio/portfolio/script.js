/* ===== Simple, beginner-friendly JavaScript ===== */
document.documentElement.classList.add('js');

const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const toast = document.getElementById('toast');

/* ---------- Edit your details here ---------- */
const MY_EMAIL = 'your-email@example.com';   // <- change to your real email

/* ---------- Toast helper ---------- */
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ---------- Mobile menu ---------- */
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.classList.toggle('open', open);
  nav.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Navbar background + active link on scroll ---------- */
const sections = document.querySelectorAll('main section[id]');
const links = navLinks.querySelectorAll('a[href^="#"]:not(.btn)');
function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  let current = 'home';
  sections.forEach(s => { if (window.scrollY + 140 >= s.offsetTop) current = s.id; });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Smooth scrolling (CSS handles it too; this is a safe fallback) ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    }
  });
});

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

/* ---------- Project slider ---------- */
const track = document.getElementById('projectsTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsBox = document.getElementById('dots');
const cards = track.querySelectorAll('.project-card');

function step() { return cards[0].offsetWidth + 22; }
function buildDots() {
  dotsBox.innerHTML = '';
  cards.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Go to project ' + (i + 1));
    b.addEventListener('click', () => track.scrollTo({ left: i * step(), behavior: 'smooth' }));
    dotsBox.appendChild(b);
  });
}
function updateSlider() {
  const max = track.scrollWidth - track.clientWidth - 2;
  prevBtn.disabled = track.scrollLeft <= 2;
  nextBtn.disabled = track.scrollLeft >= max;
  const idx = Math.round(track.scrollLeft / step());
  dotsBox.querySelectorAll('button').forEach((d, i) => d.classList.toggle('on', i === idx));
}
prevBtn.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
nextBtn.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
track.addEventListener('scroll', () => requestAnimationFrame(updateSlider), { passive: true });
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') track.scrollBy({ left: step(), behavior: 'smooth' });
  if (e.key === 'ArrowLeft') track.scrollBy({ left: -step(), behavior: 'smooth' });
});
window.addEventListener('resize', updateSlider);
buildDots(); updateSlider();

/* ---------- Placeholder links: explain instead of jumping to the top ---------- */
document.querySelectorAll('.project-link').forEach(l => {
  l.addEventListener('click', e => {
    if (l.getAttribute('href') === '#') {
      e.preventDefault();
      showToast('Add the link for "' + l.dataset.project + '" in index.html');
    }
  });
});
document.querySelectorAll('[data-social]').forEach(l => {
  l.addEventListener('click', e => {
    if (l.getAttribute('href') === '#') {
      e.preventDefault();
      showToast('Add your ' + l.dataset.social + ' profile link in index.html');
    }
  });
});

/* ---------- Contact: Send Message ---------- */
const sendBtn = document.getElementById('sendBtn');
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
sendBtn.addEventListener('click', () => {
  const open = form.hidden;
  form.hidden = !open;
  sendBtn.setAttribute('aria-expanded', String(open));
  if (open) document.getElementById('cfName').focus();
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('cfName').value.trim();
  const email = document.getElementById('cfEmail').value.trim();
  const msg = document.getElementById('cfMessage').value.trim();
  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent(msg + '\n\n— ' + name + ' (' + email + ')');
  window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + subject + '&body=' + body;
  note.textContent = 'Opening your email app…';
  showToast('Your email app should open now');
});
