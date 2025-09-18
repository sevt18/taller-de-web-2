class Tarea {
  constructor(titulo) {
    this.titulo = titulo;
    this.estado = "pendiente"; 
  }

  toggleEstado() {
    this.estado = this.estado === "pendiente" ? "completada" : "pendiente";
  }
}

const t1 = new Tarea("Estudiar JavaScript");
console.log(t1.titulo, "-", t1.estado); 

t1.toggleEstado();
console.log(t1.titulo, "-", t1.estado); 

t1.toggleEstado();
console.log(t1.titulo, "-", t1.estado); 
