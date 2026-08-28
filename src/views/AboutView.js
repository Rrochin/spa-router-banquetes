export function AboutView() {
  const container = document.createElement('div');
  container.innerHTML = `
    <h1>Sobre Nosotros</h1>
    <p>Ofrecemos servicio de banquetes y catering para eventos especiales con ingredientes frescos y de alta calidad.</p>
  `;
  return container;
}