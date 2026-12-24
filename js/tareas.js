// Lógica de las tareas. No toca la página, por eso se puede probar sola.

function crearTarea(titulo, responsable) {
  const limpio = titulo.trim();
  if (limpio === "") {
    throw new Error("Escribe el nombre de la tarea.");
  }
  return { titulo: limpio, responsable: responsable, hecha: false };
}

// Devuelve una lista nueva con la tarea marcada o desmarcada.
function alternarTarea(tareas, indice) {
  return tareas.map((tarea, i) =>
    i === indice ? { ...tarea, hecha: !tarea.hecha } : tarea
  );
}

function eliminarTarea(tareas, indice) {
  return tareas.filter((_, i) => i !== indice);
}

// EJERCICIO 3: esta función tiene un error a propósito.
// Debe contar solo las tareas que NO están hechas.
function contarPendientes(tareas) {
  return tareas.length;
}

// Permite usar estas funciones en las pruebas con Node.
if (typeof module !== "undefined") {
  module.exports = { crearTarea, alternarTarea, eliminarTarea, contarPendientes };
}
