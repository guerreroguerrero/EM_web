// portafolio.js - Galería con hover (membrete) y modal con navegación

document.addEventListener('DOMContentLoaded', function() {
  // Elementos del DOM
  const filterButtons = document.querySelectorAll('.category-circle-btn');
  const gallerySections = document.querySelectorAll('.gallery-section');
  const categoryTitle = document.getElementById('category-title');
  const categoryDescription = document.getElementById('category-description');
  
  const modal = document.getElementById('portfolio-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalTechnique = document.getElementById('modal-technique');
  const modalYear = document.getElementById('modal-year');
  const modalDesc = document.getElementById('modal-desc');
  const closeBtn = modal ? modal.querySelector('.modal-close') : null;
  const prevBtn = modal ? modal.querySelector('.modal-nav.prev') : null;
  const nextBtn = modal ? modal.querySelector('.modal-nav.next') : null;
  const overlay = modal ? modal.querySelector('.modal-overlay') : null;
  
  let currentGallery = 'digital';
  let currentIndex = 0;
  let currentCards = [];
  
  const categoryTexts = {
    digital: { title: 'Arte Digital', description: 'Explora nuestras creaciones digitales más recientes...' },
    tradicional: { title: 'Ilustración Tradicional', description: 'Descubre el arte hecho a mano con técnicas tradicionales...' },
    pinturas: { title: 'Pinturas', description: 'Admira nuestras obras pictóricas en óleo, acrílico...' }
  };
  
  function updateCategoryText(filter) {
    if (categoryTitle && categoryDescription && categoryTexts[filter]) {
      categoryTitle.textContent = categoryTexts[filter].title;
      categoryDescription.textContent = categoryTexts[filter].description;
    }
  }
  
  // Crear overlay de hover (membrete)
  function addHoverOverlay(card) {
    const imgContainer = card.querySelector('.artwork-image');
    if (!imgContainer || imgContainer.querySelector('.hover-overlay')) return;
    const title = card.querySelector('h3')?.innerText || '';
    const desc = card.querySelector('.artwork-desc')?.innerText || '';
    const overlayDiv = document.createElement('div');
    overlayDiv.className = 'hover-overlay';
    overlayDiv.innerHTML = `<strong>${title}</strong><br><span>${desc}</span>`;
    imgContainer.style.position = 'relative';
    imgContainer.appendChild(overlayDiv);
  }
  
  function applyHoverToGallery(galleryElement) {
    galleryElement.querySelectorAll('.artwork-card').forEach(card => addHoverOverlay(card));
  }
  
  // Abrir modal con la imagen clicada
  function openModal(card) {
    if (!modal) return;
    const img = card.querySelector('.artwork-image img');
    const title = card.querySelector('h3')?.innerText || '';
    const technique = card.querySelector('.artwork-technique')?.innerText || '';
    const year = card.querySelector('.artwork-year')?.innerText || '';
    const desc = card.querySelector('.artwork-desc')?.innerText || '';
    if (img) modalImg.src = img.src;
    modalTitle.textContent = title;
    modalTechnique.textContent = technique;
    modalYear.textContent = year;
    modalDesc.textContent = desc;
    currentGallery = card.closest('.gallery-grid').getAttribute('data-category');
    currentIndex = parseInt(card.getAttribute('data-index'));
    const activeGrid = document.querySelector(`.gallery-grid[data-category="${currentGallery}"]`);
    if (activeGrid) currentCards = Array.from(activeGrid.querySelectorAll('.artwork-card'));
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }
  
  function closeModal() {
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  }
  
  function showPrevImage() {
    if (currentCards.length === 0) return;
    currentIndex = (currentIndex - 1 + currentCards.length) % currentCards.length;
    openModal(currentCards[currentIndex]);
  }
  
  function showNextImage() {
    if (currentCards.length === 0) return;
    currentIndex = (currentIndex + 1) % currentCards.length;
    openModal(currentCards[currentIndex]);
  }
  
  // Eventos
  document.addEventListener('click', (e) => {
    if (e.target.closest('.modal')) return;
    const card = e.target.closest('.artwork-card');
    if (card && !e.target.closest('.hover-overlay')) openModal(card);
  });
  
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', closeModal);
  if (prevBtn) prevBtn.addEventListener('click', showPrevImage);
  if (nextBtn) nextBtn.addEventListener('click', showNextImage);
  
  document.addEventListener('keydown', (e) => {
    if (modal && modal.style.display === 'block') {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrevImage();
      if (e.key === 'ArrowRight') showNextImage();
    }
  });
  
  // Filtros por categoría
  filterButtons.forEach(button => {
    button.addEventListener('mouseenter', () => updateCategoryText(button.getAttribute('data-filter')));
    button.addEventListener('mouseleave', () => {
      const active = document.querySelector('.category-circle-btn.active');
      if (active) updateCategoryText(active.getAttribute('data-filter'));
    });
    button.addEventListener('click', function() {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      const filter = this.getAttribute('data-filter');
      updateCategoryText(filter);
      gallerySections.forEach(section => section.classList.remove('active'));
      const targetSection = document.getElementById(`gallery-${filter}`);
      if (targetSection) {
        targetSection.classList.add('active');
        applyHoverToGallery(targetSection);
      }
    });
  });
  
  // Inicialización
  gallerySections.forEach(section => applyHoverToGallery(section));
  if (filterButtons.length > 0) filterButtons[0].click();
});