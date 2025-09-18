const productos = [
  { id: 1, nombre: "Laptop", precio: 1200, categoria: "Electrónicos" },
  { id: 2, nombre: "Smartphone", precio: 800, categoria: "Electrónicos" },
  { id: 3, nombre: "Camiseta", precio: 25, categoria: "Ropa" },
  { id: 4, nombre: "Libro", precio: 15, categoria: "Libros" },
  { id: 5, nombre: "Auriculares", precio: 100, categoria: "Electrónicos" }
];

function getProducto(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const producto = productos.find(p => p.id === id);
      
      if (producto) {
        resolve(producto);
      } else {
        reject(new Error(`Producto con ID ${id} no encontrado`));
      }
    }, 500); 
  });
}



// 1. Usando .then() y .catch()
console.log("=== Ejemplo con .then() y .catch() ===");

getProducto(1)
  .then(producto => {
    console.log("Producto encontrado:", producto);
  })
  .catch(error => {
    console.error("Error:", error.message);
  });

getProducto(999)
  .then(producto => {
    console.log("Producto encontrado:", producto);
  })
  .catch(error => {
    console.error("Error:", error.message);
  });

// 2. Usando async/await
console.log("=== Ejemplo con async/await ===");

async function buscarProducto(id) {
  try {
    const producto = await getProducto(id);
    console.log("Producto encontrado:", producto);
    return producto;
  } catch (error) {
    console.error("Error:", error.message);
    throw error;
  }
}

// Llamadas de ejemplo
buscarProducto(3);
buscarProducto(777);

// 3. Múltiples productos con Promise.all()
console.log("=== Ejemplo con Promise.all() ===");

Promise.all([getProducto(1), getProducto(2), getProducto(3)])
  .then(productos => {
    console.log("Todos los productos encontrados:", productos);
  })
  .catch(error => {
    console.error("Error al obtener productos:", error.message);
  });

// 4. Manejo de errores con Promise.allSettled()
console.log("=== Ejemplo con Promise.allSettled() ===");

Promise.allSettled([getProducto(1), getProducto(999), getProducto(3)])
  .then(resultados => {
    resultados.forEach((resultado, index) => {
      if (resultado.status === 'fulfilled') {
        console.log(`Producto ${index + 1}:`, resultado.value);
      } else {
        console.log(`Error en producto ${index + 1}:`, resultado.reason.message);
      }
    });
  });