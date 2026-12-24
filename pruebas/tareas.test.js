const test = require("node:test");
const assert = require("node:assert");
const {
  crearTarea,
  alternarTarea,
  eliminarTarea,
  contarPendientes,
} = require("../js/tareas.js");

test("crea una tarea pendiente y quita espacios sobrantes", () => {
  assert.deepStrictEqual(crearTarea("  Revisar  ", "Ana"), {
    titulo: "Revisar",
    responsable: "Ana",
    hecha: false,
  });
});

test("no acepta una tarea sin nombre", () => {
  assert.throws(() => crearTarea("   ", "Ana"));
});

test("marca solo la tarea elegida", () => {
  const tareas = [crearTarea("A", "Ana"), crearTarea("B", "Ana")];
  const resultado = alternarTarea(tareas, 1);
  assert.deepStrictEqual(resultado.map((t) => t.hecha), [false, true]);
});

test("elimina solo la tarea elegida", () => {
  const tareas = [crearTarea("A", "Ana"), crearTarea("B", "Ana")];
  assert.deepStrictEqual(eliminarTarea(tareas, 0).map((t) => t.titulo), ["B"]);
});

// EJERCICIO 3: al corregir contarPendientes, quita "{ todo: true }, "
// para que esta prueba sea obligatoria.
test("cuenta solo las tareas pendientes", { todo: true }, () => {
  const tareas = alternarTarea([crearTarea("A", "Ana"), crearTarea("B", "Ana")], 0);
  assert.strictEqual(contarPendientes(tareas), 1);
});
