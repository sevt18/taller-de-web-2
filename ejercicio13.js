let usuario = {
  nombre: "Martín",
  edad: 21,
  carrera: "Ingeniería en Sistemas"
};

let usuarioJSON = JSON.stringify(usuario);

localStorage.setItem("usuario", usuarioJSON);

let usuarioRecuperado = localStorage.getItem("usuario");

let objetoUsuario = JSON.parse(usuarioRecuperado);

console.log(objetoUsuario);
console.log("Nombre:", objetoUsuario.nombre);
console.log("Edad:", objetoUsuario.edad);
