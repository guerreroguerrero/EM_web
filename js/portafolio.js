// portafolio.js - Funcionalidad para galerías

document.addEventListener('DOMContentLoaded', function() {
  // Elementos del DOM
  const filterButtons = document.querySelectorAll('.category-circle-btn');
  const gallerySections = document.querySelectorAll('.gallery-section');
  const categoryTitle = document.getElementById('category-title');
  const categoryDescription = document.getElementById('category-description');
  
  // Definir textos para cada categoría
  const categoryTexts = {
    digital: {
      title: 'Arte Digital',
      description: 'Explora nuestras creaciones digitales más recientes, desde ilustraciones vectoriales hasta arte generado por IA.'
    },
    tradicional: {
      title: 'Ilustración Tradicional',
      description: 'Descubre el arte hecho a mano con técnicas tradicionales como lápiz, tinta y acuarelas.'
    },
    pinturas: {
      title: 'Pinturas',
      description: 'Admira nuestras obras pictóricas en óleo, acrílico y otras técnicas tradicionales de pintura.'
    }
  };
  
  // Función para actualizar el texto de la categoría
  function updateCategoryText(filter) {
    if (categoryTitle && categoryDescription && categoryTexts[filter]) {
      categoryTitle.textContent = categoryTexts[filter].title;
      categoryDescription.textContent = categoryTexts[filter].description;
    }
  }
  
  // Event listeners para los botones de filtro
  filterButtons.forEach(button => {
    // Hover events
    button.addEventListener('mouseenter', function() {
      const filter = this.getAttribute('data-filter');
      updateCategoryText(filter);
    });
    
    button.addEventListener('mouseleave', function() {
      // Volver al texto del botón activo
      const activeButton = document.querySelector('.category-circle-btn.active');
      if (activeButton) {
        const activeFilter = activeButton.getAttribute('data-filter');
        updateCategoryText(activeFilter);
      }
    });
    
    // Click events
    button.addEventListener('click', function() {
      // Remover clase active de todos los botones
      filterButtons.forEach(btn => btn.classList.remove('active'));
      
      // Agregar clase active al botón clickeado
      this.classList.add('active');
      
      // Obtener el filtro seleccionado
      const filter = this.getAttribute('data-filter');
      
      // Actualizar texto
      updateCategoryText(filter);
      
      // Ocultar todas las secciones de galería
      gallerySections.forEach(section => {
        section.classList.remove('active');
      });
      
      // Mostrar la sección correspondiente
      const targetSection = document.getElementById(`gallery-${filter}`);
      if (targetSection) {
        targetSection.classList.add('active');
      }
    });
  });
  
  // Funcionalidad para mostrar/ocultar info en cards de galería
  const galleryCards = document.querySelectorAll('.gallery-grid .artwork-card');
  galleryCards.forEach(card => {
    const info = card.querySelector('.artwork-info');
    card.addEventListener('click', function() {
      // Toggle opacity
      if (info.style.opacity === '1') {
        info.style.opacity = '0';
      } else {
        info.style.opacity = '1';
      }
    });
  });
  
  // Inicializar mostrando la galería de Digital
  if (filterButtons.length > 0) {
    filterButtons[0].click();
  }
});