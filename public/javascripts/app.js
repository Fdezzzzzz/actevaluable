document.addEventListener('DOMContentLoaded', () => {
  const cerrarOpcion = (opcion, form) => {
    form.reset();
    opcion.classList.remove('activa');
  };

  const configurarOpcion = ({ opcionId, formId, cancelarId }) => {
    const opcion = document.getElementById(opcionId);
    const form = document.getElementById(formId);
    const cancelar = document.getElementById(cancelarId);

    if (!opcion || !form || !cancelar) return;

    opcion.addEventListener('click', (e) => {
      if (opcion.classList.contains('activa')) return;
      if (e.target.closest('.formulario')) return;
      opcion.classList.add('activa');
    });

    cancelar.addEventListener('click', (e) => {
      e.stopPropagation();
      cerrarOpcion(opcion, form);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Se envió correctamente');
      cerrarOpcion(opcion, form);
    });
  };

  configurarOpcion({
    opcionId: 'opcion-registrado',
    formId: 'form-registrado',
    cancelarId: 'cancelar-registrado'
  });

  configurarOpcion({
    opcionId: 'opcion-noregistrado',
    formId: 'form-noregistrado',
    cancelarId: 'cancelar-noregistrado'
  });
});
 