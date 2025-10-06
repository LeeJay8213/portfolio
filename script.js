// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const navList = document.getElementById('nav-list');
if (navToggleButton && navList) {
  navToggleButton.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    navToggleButton.setAttribute('aria-expanded', String(isOpen));
  });
  // Close when clicking a link (mobile)
  navList.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof Element && target.tagName === 'A') {
      navList.classList.remove('open');
      navToggleButton.setAttribute('aria-expanded', 'false');
    }
  });
}

// Smooth scroll enhancement for older browsers
document.addEventListener('click', (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;
  const anchor = target.closest('a[href^="#"]');
  if (!anchor) return;
  const id = anchor.getAttribute('href');
  if (!id || id === '#' || id.length < 2) return;
  const section = document.querySelector(id);
  if (!section) return;
  e.preventDefault();
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Contact form validation (basic)
const form = document.querySelector('.contact-form');
const statusEl = document.querySelector('.form-status');
function setError(id, message) {
  const el = document.querySelector(`.error[data-for="${id}"]`);
  if (el) el.textContent = message || '';
}
function validateEmail(value) {
  return /[^\s@]+@[^\s@]+\.[^\s@]+/.test(value);
}
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    setError('name');
    setError('email');
    setError('message');

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    let valid = true;
    if (!(name instanceof HTMLInputElement) || name.value.trim().length < 2) {
      setError('name', '이름을 2자 이상 입력해주세요.');
      valid = false;
    }
    if (!(email instanceof HTMLInputElement) || !validateEmail(email.value)) {
      setError('email', '유효한 이메일을 입력해주세요.');
      valid = false;
    }
    if (!(message instanceof HTMLTextAreaElement) || message.value.trim().length < 10) {
      setError('message', '메시지를 10자 이상 작성해주세요.');
      valid = false;
    }

    if (!valid) return;

    if (statusEl) {
      statusEl.textContent = '전송 중...';
    }

    // Demo: fake async submit
    setTimeout(() => {
      if (statusEl) {
        statusEl.textContent = '감사합니다! 곧 연락드릴게요.';
      }
      form.reset();
    }, 900);
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}


