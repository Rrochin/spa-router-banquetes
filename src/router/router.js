import { HomeView } from '../views/HomeView.js';
import { AboutView } from '../views/AboutView.js';
import { NotFoundView } from '../views/NotFoundView.js';

// Eliminamos el import estático de ItemDetailView de aquí arriba
// para que no se descargue al cargar la página.

const routes = [
  { path: '/', view: HomeView },
  { path: '/nosotros', view: AboutView },
  // Importación dinámica bajo demanda al entrar a la ruta:
  { 
    path: '/item/:id', 
    view: async (params) => {
      const module = await import('../views/ItemDetailView.js');
      return module.ItemDetailView(params);
    } 
  }
];

function matchRoute(path, routesList) {
  for (const route of routesList) {
    const routeParts = route.path.split('/').filter(Boolean);
    const pathParts = path.split('/').filter(Boolean);

    if (routeParts.length !== pathParts.length) continue;

    const params = {};
    let isMatch = true;

    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(':')) {
        const paramName = routeParts[i].slice(1);
        params[paramName] = pathParts[i];
      } else if (routeParts[i] !== pathParts[i]) {
        isMatch = false;
        break;
      }
    }

    if (isMatch) {
      return { route, params };
    }
  }

  return { route: { view: NotFoundView }, params: {} };
}

export async function router() {
  let fullPath = window.location.pathname;
  let relativePath = '/';

  if (fullPath.includes('/item/')) {
    relativePath = fullPath.substring(fullPath.indexOf('/item/'));
  } else if (fullPath.includes('/nosotros')) {
    relativePath = fullPath.substring(fullPath.indexOf('/nosotros'));
  } else {
    relativePath = '/';
  }

  const { route, params } = matchRoute(relativePath, routes);
  const app = document.getElementById('app');
  if (!app) return;
  app.innerHTML = '';

  const component = await route.view(params);
  app.appendChild(component);
}

export function navigateTo(url) {
  window.history.pushState(null, null, url);
  router();
}