const productos = [
  { id: 1, nombre: "Laptop", precio: 3500 },
  { id: 2, nombre: "Mouse", precio: 80 },
  { id: 3, nombre: "Teclado", precio: 120 },
  { id: 4, nombre: "Monitor", precio: 950 }
];

let carrito = [];

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    console.log("Producto no encontrado.");
    return;
  }


  const existe = carrito.some(p => p.id === id);
  if (existe) {
    console.log(`El producto "${producto.nombre}" ya está en el carrito.`);
    return;
  }

  carrito.push(producto);
  console.log(`Producto "${producto.nombre}" agregado al carrito.`);
}

function mostrarCarrito() {
  if (carrito.length === 0) {
    console.log("El carrito está vacío.");
    return;
  }

  console.log("Carrito de compras:");
  let total = 0;

  carrito.forEach((p, i) => {
    console.log(`${i + 1}. ${p.nombre} - $${p.precio}`);
    total += p.precio;
  });

  console.log("Total a pagar: $" + total);
}

agregarAlCarrito(1);
agregarAlCarrito(2);
agregarAlCarrito(2); 
agregarAlCarrito(4);

mostrarCarrito();
