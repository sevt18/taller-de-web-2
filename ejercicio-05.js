const obj1 = { a: 1, b: 2 };

const objtclon = { ...obj1, c: 3 };

console.log(objtclon);


function promedio(...numeros) {
  const suma = numeros.reduce((total, n) => total+ n, 0);
  return suma / numeros.length;
}
console.log(promedio(4, 6));
console.log(promedio(10, 20, 30, 40));
console.log(promedio(1, 2, 3, 4, 5));
