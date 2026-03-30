const navWrap = document.querySelector('.nav-wrap');
const menuToggle = document.getElementById('menuToggle');
const leadForm = document.getElementById('leadForm');
const feedback = document.getElementById('formFeedback');

menuToggle?.addEventListener('click', () => {
  const open = navWrap.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    navWrap.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

function animateCount(el, target, duration = 1250) {
  const start = performance.now();
  const from = 0;
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = Math.floor(from + (target - from) * eased);
    el.textContent = value.toLocaleString();
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const target = Number(entry.target.dataset.counter || 0);
    animateCount(entry.target, target);
    obs.unobserve(entry.target);
  });
}, { threshold: 0.6 });

document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

leadForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  feedback.textContent = 'Sending enquiry...';
  feedback.style.color = '#2c3f73';

  await new Promise(res => setTimeout(res, 1150));

  leadForm.reset();
  feedback.textContent = 'Thanks! Your enquiry was sent successfully. We will contact you shortly.';
  feedback.style.color = '#177245';
});
