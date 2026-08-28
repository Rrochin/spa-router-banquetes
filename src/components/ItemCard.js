import { slugify } from '../utils/slugify.js';

export function ItemCard(item) {
  const slug = slugify(item.nombre);
  return `
    <div class="card" data-slug="${slug}">
      <h3>${item.nombre}</h3>
      <p><strong>Categoría:</strong> ${item.categoria}</p>
      <p><strong>Precio:</strong> $${item.precio} MXN</p>
      <p>${item.descripcion}</p>
      <a href="/item/${item.id}" class="btn" data-link>Ver detalle</a>
    </div>
  `;
}