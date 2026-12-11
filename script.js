// Wait until all HTML is available before initializing interactions.
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const themeToggle = document.querySelector('.theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const backToTop = document.querySelector('.back-to-top');

  // Restore the user's theme choice, otherwise use the dark portfolio theme.
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') {
    body.classList.add('light-theme');
    themeIcon.textContent = '☀';
    themeToggle.setAttribute('aria-label', 'Switch to dark theme');
  }

  themeToggle.addEventListener('click', () => {
    const isLight = body.classList.toggle('light-theme');
    themeIcon.textContent = isLight ? '☀' : '☾';
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  });

  // Accessible mobile navigation.
  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    navToggle.setAttribute('aria-label', open ? 'Open navigation menu' : 'Close navigation menu');
    navMenu.classList.toggle('open', !open);
    body.classList.toggle('menu-open', !open);
  });

  navLinks.forEach(link => link.addEventListener('click', () => {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
    navMenu.classList.remove('open');
    body.classList.remove('menu-open');
  }));

  // Typing effect with a small, readable set of role phrases.
  const typingText = document.querySelector('.typing-text');
  const phrases = ['Web Developer', 'Frontend Developer', 'BCA Student', 'Creative Learner'];
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeEffect() {
    const phrase = phrases[phraseIndex];
    typingText.textContent = phrase.slice(0, characterIndex);

    if (!deleting && characterIndex < phrase.length) {
      characterIndex++;
      setTimeout(typeEffect, 85);
    } else if (!deleting) {
      deleting = true;
      setTimeout(typeEffect, 1400);
    } else if (characterIndex > 0) {
      characterIndex--;
      setTimeout(typeEffect, 45);
    } else {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typeEffect, 300);
    }
  }
  typeEffect();

  // Reveal elements when they enter the viewport.
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => revealObserver.observe(element));

  // Highlight the navigation link for the section nearest to the viewport top.
  const sections = [...document.querySelectorAll('main section[id]')];
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
  sections.forEach(section => sectionObserver.observe(section));

  // Header shadow, back-to-top visibility and smooth interaction state.
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mailto-based contact form validation.
  const contactForm = document.querySelector('#contact-form');
  const fields = {
    name: document.querySelector('#name'),
    email: document.querySelector('#email'),
    subject: document.querySelector('#subject'),
    message: document.querySelector('#message')
  };

  function setError(field, message) {
    const wrapper = field.closest('.form-field');
    wrapper.classList.toggle('has-error', Boolean(message));
    wrapper.querySelector('.error-message').textContent = message;
  }

  function validateField(field) {
    const value = field.value.trim();
    if (!value) return 'This field is required.';
    if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.';
    return '';
  }

  Object.values(fields).forEach(field => {
    field.addEventListener('blur', () => setError(field, validateField(field)));
    field.addEventListener('input', () => {
      if (field.closest('.form-field').classList.contains('has-error')) setError(field, validateField(field));
    });
  });

  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    let isValid = true;
    Object.values(fields).forEach(field => {
      const error = validateField(field);
      setError(field, error);
      if (error) isValid = false;
    });

    if (!isValid) {
      contactForm.querySelector('.has-error input, .has-error textarea')?.focus();
      return;
    }

    const subject = encodeURIComponent(fields.subject.value.trim());
    const bodyText = encodeURIComponent(
      `Name: ${fields.name.value.trim()}\nEmail: ${fields.email.value.trim()}\n\n${fields.message.value.trim()}`
    );
    window.location.href = `mailto:24uca076@muthayammal.in?subject=${subject}&body=${bodyText}`;
  });

  // Dynamic footer year.
  document.querySelector('#copyright-year').textContent = new Date().getFullYear();

  // Optional custom cursor: enabled only for fine-pointer desktop devices.
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  if (finePointer) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    window.addEventListener('mousemove', event => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, input, textarea').forEach(element => {
      element.addEventListener('mouseenter', () => body.classList.add('cursor-hover'));
      element.addEventListener('mouseleave', () => body.classList.remove('cursor-hover'));
    });
  }

  // Subtle 3D tilt on project cards for desktop users.
  if (finePointer) {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mousemove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 3}deg) rotateX(${y * -3}deg) translateY(-8px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }
});
