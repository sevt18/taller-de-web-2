class Tarea {
  constructor(titulo) {
    this.titulo = titulo;
    this.estado = "pendiente";
  }

  toggleEstado() {
    this.estado = this.estado === "pendiente" ? "completada" : "pendiente";
  }
}

let tareas = [];

function crearTarea(titulo) {
  const nuevaTarea = new Tarea(titulo);
  tareas.push(nuevaTarea);
  console.log(`Tarea "${titulo}" creada`);
}

function leerTareas() {
  console.log("Lista de tareas:");
  tareas.forEach((t, i) => {
    console.log(`${i + 1}. ${t.titulo} - ${t.estado}`);
  });
}

function actualizarTarea(indice, nuevoTitulo) {
  if (tareas[indice]) {
    tareas[indice].titulo = nuevoTitulo;
    console.log(`Tarea en posición ${indice + 1} actualizada`);
  } else {
    console.log("No existe la tarea en ese índice");
  }
}

function eliminarTarea(indice) {
  if (tareas[indice]) {
    console.log(`Tarea "${tareas[indice].titulo}" eliminada`);
    tareas.splice(indice, 1);
  } else {
    console.log("No existe la tarea en ese índice");
  }
}


crearTarea("Estudiar JavaScript");
crearTarea("Hacer ejercicio");
leerTareas();

actualizarTarea(0, "Estudiar módulos en JS");
leerTareas();

tareas[1].toggleEstado(); 
leerTareas();

eliminarTarea(0);
leerTareas();
