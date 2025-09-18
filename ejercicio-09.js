function operar(a,b,callback) {
    let sumar = a + b;
    let restar = a - b;
    let multiplicar = a * b;
    let dividir = a / b;
    return callback(sumar, restar, multiplicar, dividir);
}
let pepe = operar(4, 2, (sumar, restar, multiplicar, dividir) => {
    return `suma: ${sumar}, resta: ${restar}, multiplicacion: ${multiplicar}, division: ${dividir}`;
}
);
console.log(pepe);
