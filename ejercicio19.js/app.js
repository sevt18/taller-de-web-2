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
    btnEliminar.className = "eliminar";
    btnEliminar.style.marginLeft = "12px";

    li.appendChild(spanTitulo);
    li.appendChild(spanEstado);
    li.appendChild(btnEliminar);

    ul.appendChild(li);
  });


  ul.addEventListener("click", (e) => {
    const target = e.target;

    if (target.classList.contains("eliminar")) {
      const li = target.closest("li");
      const index = li.dataset.index;
      tareas.splice(index, 1);
      renderLista();
      return;
    }


    const li = target.closest("li");
    if (li) {
      const index = li.dataset.index;
      tareas[index].toggleEstado();
      renderLista();
    }
  });

  root.appendChild(ul);
}

renderLista();
