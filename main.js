// Gestion du changement de fond du header après défilement
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  if (window.scrollY > 80) {
    header.style.background = 'rgba(62, 39, 35, 0.95)';
  } else {
    header.style.background = 'rgba(62, 39, 35, 0.8)';
  }
});

// Mise en surbrillance du lien de navigation en fonction de la section visible
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.site-nav a');

  function activateLink() {
    let index = sections.length;
    while (--index >= 0) {
      const section = sections[index];
      if (window.scrollY + 80 >= section.offsetTop) {
        navLinks.forEach((link) => link.classList.remove('active'));
        const active = document.querySelector(
          `.site-nav a[href="#${section.id}"]`
        );
        if (active) active.classList.add('active');
        break;
      }
    }
  }
  activateLink();
  window.addEventListener('scroll', activateLink);

  // Filtrage du menu
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Mettre à jour l’état actif
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      // Afficher/cacher les cartes en fonction du filtre
      menuCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // IntersectionObserver pour les animations de révélation
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => {
    observer.observe(el);
  });

  // Gestion du bouton d’appel à l’action collant
  const stickyCta = document.getElementById('sticky-cta');
  function toggleStickyCta() {
    const trigger = document.getElementById('menu');
    if (!trigger) return;
    const triggerBottom = trigger.getBoundingClientRect().bottom;
    // Afficher le CTA après avoir dépassé la moitié de l’écran
    if (window.scrollY > window.innerHeight * 0.5) {
      stickyCta.classList.add('show');
    } else {
      stickyCta.classList.remove('show');
    }
  }
  toggleStickyCta();
  window.addEventListener('scroll', toggleStickyCta);
});