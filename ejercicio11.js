const listado = [
  { id: 1, nombre: "pepepe" },
  { id: 2, nombre: "maritn" },
  { id: 3, nombre: "sebas" },
  { id: 4, nombre: "pepe" },
  { id: 5, nombre: "juan" },
];

function getProducto(id) {
  return new Promise((resolve, reject) => {
    const producto = listado.find((p) => p.id === id);
    if (producto) {
      resolve(producto);
    } else {
      reject(new Error("El id no está en el listado"));
    }
  });
}

async function buscarProducto(id) {
  console.log("Inicio de la búsqueda...");

  try {
    const producto = await getProducto(id);
    console.log("Producto encontrado:", producto);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

buscarProducto(2); 
buscarProducto(10); 