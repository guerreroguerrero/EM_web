document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  if (!toggle || !nav) return;

  const links = Array.from(nav.querySelectorAll('a'));

  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  };

  // Toggle menú hamburguesa
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  // Cerrar menú al hacer clic fuera en móvil
  document.addEventListener('click', e => {
    if (window.innerWidth <= 768) {
      const insideNav = e.target.closest('.nav');
      const insideToggle = e.target.closest('.nav-toggle');

      if (!insideNav && !insideToggle) {
        closeMenu();
      }
    }
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) closeMenu();
    });
  });
});

// Función para manejar el modal de visualización de obras/productos
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('artwork-modal');
  if (!modal) return;

  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalTechnique = document.getElementById('modal-technique');
  const modalYear = document.getElementById('modal-year');
  const modalPrice = document.getElementById('modal-price');
  const modalDesc = document.getElementById('modal-desc');
  const modalLink = document.getElementById('modal-link');
  const modalClose = document.querySelector('.modal-close');
  const modalOverlay = document.querySelector('.modal-overlay');

  // Función para abrir el modal
  function openModal(card) {
    const img = card.querySelector('.artwork-image img');
    const title = card.querySelector('h3');
    const technique = card.querySelector('.artwork-technique');
    const year = card.querySelector('.artwork-year');
    const price = card.querySelector('.product-price');
    const desc = card.querySelector('.artwork-desc');
    const link = card.querySelector('a');

    if (img) modalImg.src = img.src;
    if (title) modalTitle.textContent = title.textContent;
    if (technique) modalTechnique.textContent = technique.textContent;
    if (year) modalYear.textContent = year ? year.textContent : '';
    if (price) modalPrice.textContent = price ? price.textContent : '';
    if (desc) modalDesc.textContent = desc.textContent;
    if (link) {
      modalLink.href = link.href;
      modalLink.style.display = 'inline-block';
    } else {
      modalLink.style.display = 'none';
    }

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevenir scroll del body
  }

  // Función para cerrar el modal
  function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaurar scroll
  }

  // Event listeners para abrir modal al hacer clic en las imágenes (usando delegation)
  document.addEventListener('click', (e) => {
    const imgContainer = e.target.closest('.artwork-card .artwork-image');
    if (imgContainer) {
      e.preventDefault(); // Prevenir cualquier comportamiento por defecto
      const card = imgContainer.closest('.artwork-card');
      openModal(card);
    }
  });

  // Event listeners para cerrar modal
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
  }

  // Cerrar modal con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      closeModal();
    }
  });
});