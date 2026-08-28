export function NotFoundView() {
  const container = document.createElement('div');
  container.innerHTML = `
    <h1>404 - Página no encontrada</h1>
    <a href="/">Volver al menú</a>
  `;
  return container;
}