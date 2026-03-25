const nav = document.querySelector('.site-nav');
const toggle = document.querySelector('.menu-toggle');
const page = document.body.dataset.page;

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const pageMap = {
  home: 'index.html',
  services: 'business.html',
  showcase: 'cases.html',
  culture: 'culture.html',
  contact: 'contact.html',
  privacy: 'privacy.html',
  terms: 'terms.html'
};

if (nav && page && pageMap[page]) {
  [...nav.querySelectorAll('a')].forEach((link) => {
    const href = link.getAttribute('href');
    if (href === pageMap[page]) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

const yearNode = document.querySelector('[data-year]');
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const revealTargets = document.querySelectorAll('.info-card, .detail-card, .case-card, .value-card, .contact-card, .card-surface, .cta-card');
if ('IntersectionObserver' in window && revealTargets.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealTargets.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 40, 240)}ms`;
    element.classList.add('reveal-ready');
    observer.observe(element);
  });
} else {
  revealTargets.forEach((element) => {
    element.classList.add('in-view');
  });
}
