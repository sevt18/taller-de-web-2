
const listado = [
  { id: 1, nombre: "pepepe",},
  { id: 2, nombre: "maritn", },
  { id: 3, nombre: "sebas", },
  { id: 4, nombre: "pepe", },
  { id: 5, nombre: "juan", },
];  

function getProducto(id) {
  return new Promise((resolve, reject) => {
    const listado = listado.find((p) => p.id === id);
    if (listado) {
      resolve(listado);
    } else {
      reject(new Error("Producto no encontrado"));
    }
  });
}

console.log("Inicio de la busqueda");

 let p =getProducto(2);

resultado = p.then((coso) => {  
  console.log("Producto encontrado:", coso);
});