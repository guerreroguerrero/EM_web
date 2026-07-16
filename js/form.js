// form.js - Manejo de formularios

document.addEventListener('DOMContentLoaded', function() {
  // Formulario de comisiones
  const commissionsForm = document.getElementById('commissions-form');

  if (commissionsForm) {
    commissionsForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Recopilar datos del formulario
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);

      // Validar campos requeridos
      const requiredFields = ['name', 'email', 'commission-type', 'description'];
      let isValid = true;

      requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
          isValid = false;
          const input = document.getElementById(field);
          input.style.borderColor = 'red';
        } else {
          const input = document.getElementById(field);
          input.style.borderColor = '#ddd';
        }
      });

      if (!isValid) {
        alert('Por favor, completa todos los campos requeridos.');
        return;
      }

      // Crear mensaje para WhatsApp
      const message = `*Solicitud de Comisión - Guerrero Studio Co*

*Nombre:* ${data.name}
*Email:* ${data.email}
*Teléfono:* ${data.phone || 'No proporcionado'}
*Tipo de comisión:* ${data['commission-type']}
*Descripción:* ${data.description}
*Presupuesto:* ${data.budget || 'No especificado'}
*Fecha límite:* ${data.deadline || 'No especificada'}
*Referencias:* ${data.references || 'Ninguna'}

¡Hola! Me gustaría encargar una obra personalizada.`;

      // Codificar mensaje para URL
      const encodedMessage = encodeURIComponent(message);

      // URL de WhatsApp
      const whatsappUrl = `https://wa.me/573001112233?text=${encodedMessage}`;

      // Abrir WhatsApp
      window.open(whatsappUrl, '_blank');

      // Resetear formulario
      this.reset();

      // Mostrar mensaje de éxito
      alert('¡Gracias por tu interés! Te estamos redirigiendo a WhatsApp para continuar con tu solicitud.');
    });
  }
});