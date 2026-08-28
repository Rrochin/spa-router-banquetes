// OBLIGATORIO: La función debe ser 'async' para poder usar 'await'
export async function ItemDetailView(params) {
  const container = document.createElement('div');

  // Sintaxis correcta para importar el módulo de forma dinámica y obtener el export default:
  const module = await import('../services/itemsService.js');
  const itemsService = module.default;

  const item = itemsService.getById(params.id);

  if (!item) {
    container.innerHTML = `
      <div class="item-detail">
        <h1>Platillo no encontrado</h1>
        <a href="/" class="btn" data-link>← Volver al menú</a>
      </div>
    `;
    return container;
  }

  container.innerHTML = `
    <div class="item-detail">
      <h1>${item.nombre}</h1>
      <p><strong>Categoría:</strong> ${item.categoria}</p>
      <p><strong>Precio:</strong> $${item.precio} MXN</p>
      <p>${item.descripcion}</p>
      <a href="/" class="btn" data-link>← Volver al menú</a>
    </div>
  `;

  return container;
}