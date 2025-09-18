
/* var animal; // acceso global
let animal2; // acceso de bloque
const animal3 = "perro"; // acceso de bloque y no reasignable */

if (true) {
  var animal = "gato";
}

console.log("Fuera del bloque:", animal); // se ve
if (true) {
  let animal2 = "tortuga";
  
  console.log("Dentro del bloque:", animal2);
}
console.log("Fuera del bloque:", animal2); // no se ve

const animal3 = "perro";
animal3 = "loro"; // error no se puede reasignar


