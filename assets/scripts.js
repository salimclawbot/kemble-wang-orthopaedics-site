window.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.primary-nav a');
  links.forEach((link) => {
    if (link.dataset.section === window.__activeSection) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.primary-nav');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  const revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${Math.min(index * 0.06, 0.5)}s`;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealNodes.forEach((node) => io.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  const referralForm = document.querySelector('.refer-form');
  if (referralForm) {
    referralForm.addEventListener('submit', (event) => {
      event.preventDefault();
      alert('Thank you. Your referral form has been saved for secure submission review.');
      referralForm.reset();
    });
  }
});
