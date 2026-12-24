// Conecta la lógica (tareas.js) con la página (index.html).
// Las tareas viven en memoria: al recargar la página se reinician.

let tareas = [
  crearTarea("Clonar el repositorio", EQUIPO[0].nombre),
  crearTarea("Hacer mi primer pull request", EQUIPO[1].nombre),
];

const lista = document.getElementById("lista");
const contador = document.getElementById("contador");
const formulario = document.getElementById("formulario");
const campoTitulo = document.getElementById("titulo");
const campoResponsable = document.getElementById("responsable");
const mensajeError = document.getElementById("error");

function mostrarEquipo() {
  const ul = document.getElementById("equipo");
  EQUIPO.forEach((persona) => {
    const li = document.createElement("li");
    li.textContent = persona.nombre;
    const rol = document.createElement("small");
    rol.textContent = persona.rol;
    li.append(rol);
    ul.append(li);
    campoResponsable.append(new Option(persona.nombre));
  });
}

function mostrarTareas() {
  lista.replaceChildren();
  tareas.forEach((tarea, i) => {
    const li = document.createElement("li");
    li.className = tarea.hecha ? "hecha" : "";

    const casilla = document.createElement("input");
    casilla.type = "checkbox";
    casilla.id = "tarea-" + i;
    casilla.checked = tarea.hecha;
    casilla.addEventListener("change", () => {
      tareas = alternarTarea(tareas, i);
      mostrarTareas();
    });

    const etiqueta = document.createElement("label");
    etiqueta.htmlFor = casilla.id;
    etiqueta.textContent = tarea.titulo;
    const responsable = document.createElement("small");
    responsable.textContent = tarea.responsable;
    etiqueta.append(responsable);

    const borrar = document.createElement("button");
    borrar.type = "button";
    borrar.textContent = "Eliminar";
    borrar.addEventListener("click", () => {
      tareas = eliminarTarea(tareas, i);
      mostrarTareas();
    });

    li.append(casilla, etiqueta, borrar);
    lista.append(li);
  });
  contador.textContent = "Pendientes: " + contarPendientes(tareas);
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  try {
    tareas = [...tareas, crearTarea(campoTitulo.value, campoResponsable.value)];
    campoTitulo.value = "";
    mensajeError.textContent = "";
    mostrarTareas();
  } catch (error) {
    mensajeError.textContent = error.message;
  }
  campoTitulo.focus();
});

mostrarEquipo();
mostrarTareas();
