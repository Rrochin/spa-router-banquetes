import itemsService from '../services/itemsService.js';
import { ItemCard } from '../components/ItemCard.js';

export function HomeView() {
  const container = document.createElement('div');
  const items = itemsService.getAll();

  container.innerHTML = `
    <h1>MENÚ DE BANQUETES</h1>
    <div class="items-list">
      ${items.map(item => ItemCard(item)).join('')}
    </div>
  `;

  return container;
}