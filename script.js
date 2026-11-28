// Navegación: al elegir una sección, cerramos el menú desplegable en móviles.
const menuToggle = document.querySelector('#nav-toggle');
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (menuToggle) menuToggle.checked = false;
  });
});

// Marca en el menú la sección que se está viendo.
const sections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => observer.observe(section));
}

// Permite ampliar el videojuego integrado dentro del iframe.
const fullscreenButton = document.querySelector('#fullscreen-btn');
const gameFrame = document.querySelector('#game-frame');
if (fullscreenButton && gameFrame) {
  fullscreenButton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (gameFrame.requestFullscreen) {
        await gameFrame.requestFullscreen();
      }
    } catch (error) {
      console.error('No se pudo activar la pantalla completa:', error);
    }
  });
}
