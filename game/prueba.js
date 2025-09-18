// Obtener los elementos del DOM
const campoNumero = document.getElementById('miCampo');
const boton = document.getElementById('miBoton');

// Añadir un escuchador de eventos al campo numérico
campoNumero.addEventListener('input', function() {
  // Obtener el valor del campo numérico
  const valorCampo = parseInt(this.value, 10); // Convertir a entero

  // Comprobar si el valor es igual a 50
  if (valorCampo === 50) {
    boton.classList.remove('oculto'); // Mostrar el botón
  } else {
    boton.classList.add('oculto'); // Ocultar el botón
  }
});