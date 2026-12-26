
/* ── SCROLL PROGRESS BAR ── */
window.addEventListener('scroll', () => {
  const el = document.getElementById('prog');

  if (el) {
    const total = document.body.scrollHeight - window.innerHeight;
    const pct = total > 0
      ? (window.scrollY / total) * 100
      : 0;

    el.style.width = pct + '%';
  }
});

/* ── MOBILE MENU ── */
function toggleMenu() {
  document.getElementById('mobileMenu')?.classList.toggle('open');
}

function closeMenu() {
  document.getElementById('mobileMenu')?.classList.remove('open');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobileMenu');
  const btn = document.querySelector('.hamburger');

  if (
    menu?.classList.contains('open') &&
    !menu.contains(e.target) &&
    !btn?.contains(e.target)
  ) {
    menu.classList.remove('open');
  }
});

/* ── FADE-UP ON SCROLL ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const siblings =
        entry.target.parentElement.querySelectorAll('.fade-up');

      const index = Array.from(siblings).indexOf(entry.target);

      entry.target.style.transitionDelay = (index * 80) + 'ms';
      entry.target.classList.add('visible');

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up').forEach(el => {
  observer.observe(el);
});

/* ── ACTIVE NAV HIGHLIGHT ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';

        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = '#e2e8f0';
        }
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(sec => navObserver.observe(sec));

/* ── CONTACT FORM - FORMSPREE ── */

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbgyqaoz';


async function sendMsg(e) {
  e.preventDefault();

  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');

  if (!btn) {
    alert('Submit button not found. Check your HTML.');
    return;
  }

  const originalText = btn.textContent;

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  btn.disabled = true;
  btn.textContent = 'SENDING...';

  try {
    const response = await fetch(
      'https://formspree.io/f/xbgyqaoz',
      {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json'
        }
      }
    );

    const responseText = await response.text();

    let result = {};
    try {
      result = JSON.parse(responseText);
    } catch {
      result = { message: responseText };
    }

    console.log('Formspree HTTP status:', response.status);
    console.log('Formspree response:', result);

    if (!response.ok) {
      throw new Error(
        result.errors?.map(err => err.message).join(', ') ||
        result.error ||
        result.message ||
        `HTTP error ${response.status}`
      );
    }

    btn.textContent = 'MESSAGE SENT ✓';
    btn.style.background = '#16a34a';
    form.reset();

  } catch (error) {
    console.error('Contact form error:', error);

    btn.textContent = 'FAILED: ' + error.message;
    btn.style.background = '#dc2626';

  } finally {
    btn.disabled = false;

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
    }, 5000);
  }
}
