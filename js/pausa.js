// Botón para pausar el vídeo y el slider de la portada
const video = document.querySelector('.hero-video');
const slider = document.querySelector('.slider-pista');
const botonPausa = document.getElementById('pausa');

botonPausa.addEventListener('click', function () {
    if (video.paused) {
        video.play();
        slider.style.animationPlayState = 'running';
        botonPausa.textContent = 'Pausar animaciones';
    } else {
        video.pause();
        slider.style.animationPlayState = 'paused';
        botonPausa.textContent = 'Reanudar animaciones';
    }
});

// Si el usuario prefiere menos movimiento, el vídeo empieza parado
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.pause();
    botonPausa.textContent = 'Reanudar animaciones';
}
