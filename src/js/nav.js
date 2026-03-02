/** Navegación móvil y scroll suave para enlaces internos */
function smoothScrollTo(targetId) {
  const target = document.getElementById(targetId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function initNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  navToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
  });

  /* Todos los enlaces internos (#seccion) - nav, hero, CTA, etc. */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === '#') return;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      smoothScrollTo(href.slice(1));
      navMenu?.classList.remove('active');
    });
  });

  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });
}
