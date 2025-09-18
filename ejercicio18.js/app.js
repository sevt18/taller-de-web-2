class Tarea {
  constructor(titulo) {
    this.titulo = titulo;
    this.estado = "pendiente";
  }

  toggleEstado() {
    this.estado = this.estado === "pendiente" ? "completada" : "pendiente";
  }
}

const tareas = [
  new Tarea("Estudiar JavaScript"),
  new Tarea("Hacer ejercicio"),
  new Tarea("Comprar ingredientes")
];

function renderLista() {
  const root = document.getElementById("root");
  root.innerHTML = ""; 

  const titulo = document.createElement("h2");
  titulo.textContent = "Mis tareas";
  root.appendChild(titulo);

  const ul = document.createElement("ul");

  tareas.forEach((tarea, index) => {
    const li = document.createElement("li");
    li.dataset.index = index;

    const spanTitulo = document.createElement("span");
    spanTitulo.className = "titulo";
    spanTitulo.textContent = tarea.titulo;

    const spanEstado = document.createElement("span");
    spanEstado.className = "estado";
    spanEstado.textContent = tarea.estado;

    if (tarea.estado === "completada") {
      li.classList.add("completada");
    }

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.style.marginLeft = "12px";

    btnEliminar.addEventListener("click", (e) => {
      e.stopPropagation(); 
      tareas.splice(index, 1); 
      renderLista(); 
    });

    li.appendChild(spanTitulo);
    li.appendChild(spanEstado);
    li.appendChild(btnEliminar);

    li.addEventListener("click", () => {
      tarea.toggleEstado();
      renderLista();
    });

    ul.appendChild(li);
  });

  root.appendChild(ul);
}

renderLista();
