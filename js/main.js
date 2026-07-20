// NERO TAKEOFFS — site interactions

// Capture mode (?shot): compacts the full-screen hero so the whole page
// fits a single tall screenshot. Used for visual QA only.
if (new URLSearchParams(location.search).has('shot')) {
  document.documentElement.classList.add('shot');
}

// Scroll-reveal: elements with .reveal fade up when they enter the viewport.
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Stagger: children of .stagger containers reveal one after another.
document.querySelectorAll('.stagger').forEach((group) => {
  [...group.children].forEach((child, i) => {
    child.style.transitionDelay = (i * 90) + 'ms';
  });
});

// Nav: solidify background after scrolling past the hero top.
const nav = document.getElementById('nav');
addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 40);
}, { passive: true });

// Mobile menu toggle.
const toggle = document.querySelector('.nav-toggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.nav-links a').forEach((a) =>
    a.addEventListener('click', () => nav.classList.remove('open'))
  );
}

// Footer copyright year.
const c = document.getElementById('copyright');
if (c) c.textContent = '© ' + new Date().getFullYear() + ' Nero Takeoffs';
