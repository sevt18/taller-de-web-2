let user = {
  nombre: "ana",
  rol: "admin",
};



function describeUser(user) {
  return `El usuario ${user.nombre} tiene el rol de ${user.rol }.`;
}
console.log(describeUser(user)); 