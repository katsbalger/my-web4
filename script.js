// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const headerInner = document.querySelector('.header-inner');

if (navToggle && headerInner) {
  navToggle.addEventListener('click', () => {
    const isOpen = headerInner.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  headerInner.querySelectorAll('.nav-links a, .header-actions a').forEach((link) => {
    link.addEventListener('click', () => {
      headerInner.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// CTA form (placeholder submit handling)
const ctaForm = document.querySelector('.cta-form');

if (ctaForm) {
  ctaForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = ctaForm.querySelector('input[type="email"]').value;
    const button = ctaForm.querySelector('button');
    const originalText = button.textContent;

    button.textContent = '가입 완료!';
    button.disabled = true;

    console.log('Signup email:', email);

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      ctaForm.reset();
    }, 2500);
  });
}

// Scroll-based effects: progress bar, sticky header shadow, back-to-top visibility
const progressBar = document.querySelector('.scroll-progress span');
const siteHeader = document.querySelector('.site-header');
const backToTop = document.querySelector('.back-to-top');

let ticking = false;
function onScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (progressBar) progressBar.style.width = `${progress}%`;
  if (siteHeader) siteHeader.classList.toggle('scrolled', scrollTop > 8);
  if (backToTop) backToTop.classList.toggle('visible', scrollTop > 500);

  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(onScroll);
    ticking = true;
  }
}, { passive: true });
onScroll();

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Reveal-on-scroll animations (progressive enhancement)
const revealEls = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window && revealEls.length) {
  document.body.classList.add('js-reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = Number(entry.target.dataset.revealDelay || 0);
        entry.target.style.transitionDelay = `${delay * 90}ms`;
        entry.target.classList.add('reveal-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el) => revealObserver.observe(el));
}

// Tilt + glow effect for feature cards
document.querySelectorAll('.tilt-card').forEach((card) => {
  const maxTilt = 8;

  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const ry = ((x / rect.width) - 0.5) * maxTilt * 2;
    const rx = (0.5 - (y / rect.height)) * maxTilt * 2;

    card.style.setProperty('--rx', `${rx}deg`);
    card.style.setProperty('--ry', `${ry}deg`);
    card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
  });

  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });
});

// Magnetic hover effect for primary hero buttons
document.querySelectorAll('.btn-magnetic').forEach((btn) => {
  const strength = 14;

  btn.addEventListener('mousemove', (event) => {
    const rect = btn.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate(${(x / rect.width) * strength}px, ${(y / rect.height) * strength}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// Ripple effect on button click
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('click', (event) => {
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');

    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// FAQ accordion
document.querySelectorAll('.faq-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
  });
});
