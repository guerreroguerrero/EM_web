document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  if (!toggle || !nav) return;

  // Toggle menú hamburguesa
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Cerrar menú al hacer clic fuera en móvil
  document.addEventListener('click', e => {
    if (window.innerWidth <= 768) {
      const insideNav = e.target.closest('.nav');
      const insideToggle = e.target.closest('.nav-toggle');
      
      if (!insideNav && !insideToggle) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
});