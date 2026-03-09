// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {
	const boton = document.getElementById('btn-mensaje');
	const textoMensaje = document.getElementById('mensaje-dinamico');

	// Añadir evento de clic
	boton.addEventListener('click', () => {
		textoMensaje.textContent =
			'¡Gracias por visitar mi portafolio! JavaScript está funcionando correctamente.';
		textoMensaje.style.color = '#27ae60';
		textoMensaje.style.fontWeight = 'bold';
	});

	console.log('Portafolio cargado exitosamente.');
});
