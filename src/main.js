import { router, navigateTo } from './router/router.js';

document.addEventListener('DOMContentLoaded', () => {
  document.body.addEventListener('click', (e) => {
    // Busca si el elemento clickeado (o alguno de sus padres) tiene data-link
    const link = e.target.closest('[data-link]');
    
    if (link) {
      e.preventDefault(); // Evita que la página intente recargar y cause 'Cannot GET'
      const href = link.getAttribute('href');
      navigateTo(href);
    }
  });

  router();
});

window.addEventListener('popstate', router);