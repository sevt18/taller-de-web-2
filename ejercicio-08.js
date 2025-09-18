let listado = [
    { id: 1, nombre: "pepepe" },
    { id: 2, nombre: "maritn" },
    { id: 3, nombre: "sebas" },
    { id: 4, nombre: "pepe" },
    { id: 5, nombre: "juan" },
];

let coso = listado.find((p) => p.id === 2) ? listado.find((p) => p.id === 2) : "no es el esta";


console.log("Producto encontrado:", coso);