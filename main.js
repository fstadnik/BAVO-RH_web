// ── NAVBAR: přidat stín při scrollování ──
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── MOBILE MENU: otevřít/zavřít ──
function toggleMenu() {
  const mobileNav = document.getElementById('mobileNav');
  mobileNav.classList.toggle('open');
}

// Zavřít mobilní menu při kliku mimo něj
document.addEventListener('click', (e) => {
  const mobileNav = document.getElementById('mobileNav');
  const burger = document.getElementById('burger');
  if (!mobileNav.contains(e.target) && !burger.contains(e.target)) {
    mobileNav.classList.remove('open');
  }
});

// ── REVEAL: animace při scrollování ──
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Malé zpoždění pro každý element – staggered efekt
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => revealObserver.observe(el));

// ── KONTAKTNÍ FORMULÁŘ ──
function submitForm() {
  // Jednoduché ověření
  const name = document.querySelector('input[type="text"]').value.trim();
  const email = document.querySelector('input[type="email"]').value.trim();

  if (!name || !email) {
    alert('Prosím vyplňte alespoň jméno a e-mail.');
    return;
  }

  // Skrýt tlačítko, zobrazit potvrzení
  const btn = document.querySelector('.btn-submit');
  const success = document.getElementById('form-success');

  btn.disabled = true;
  btn.textContent = 'Odesílám...';

  // Simulace odeslání (v reálu by zde byl fetch na server)
  setTimeout(() => {
    btn.style.display = 'none';
    success.classList.remove('hidden');
  }, 1000);
}

// ── SMOOTH SCROLL pro nav odkazy ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      const offset = 80; // výška navbaru
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── AKTIVNÍ SEKCE v navbaru ──
const sections = document.querySelectorAll('section[id], div[id="stats"]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--blue)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));