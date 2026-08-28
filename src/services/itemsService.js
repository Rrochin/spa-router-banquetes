const items = [
  { id: '1', nombre: 'Pechuga Cordon Bleu', categoria: 'Plato Fuerte', precio: 180, descripcion: 'Pechuga de pollo empanizada rellena de jamón y queso con crema de champiñones.' },
  { id: '2', nombre: 'Pasta Alfredo con Pollo', categoria: 'Pasta', precio: 150, descripcion: 'Fettuccine en salsa cremosa de queso parmesano con pechuga a la plancha.' },
  { id: '3', nombre: 'Ensalada Cesar', categoria: 'Entrada', precio: 90, descripcion: 'Lechuga fresca, aderezo cesar casero, croutones y queso parmesano.' },
  { id: '4', nombre: 'Crema de Papa con Tocino', categoria: 'Sopa', precio: 85, descripcion: 'Sopa suave de papa natural servida con tocino crujiente.' }
];

const itemsService = {
  getAll: () => items,
  getById: (id) => items.find(item => item.id === String(id))
};

export default itemsService;