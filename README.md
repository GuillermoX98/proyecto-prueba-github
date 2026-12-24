# Tablero del equipo

Página sencilla de tareas para practicar GitHub en equipo. Para verla, abre `index.html` en el navegador. No hay que instalar nada más que Git.

## 1. Publicar las ramas iniciales (una sola persona)

1. En GitHub crea un repositorio **vacío** (sin README) llamado `proyecto-prueba-github`.
2. Reemplaza `TU-USUARIO` en la URL de `origin` por tu usuario de GitHub. Después, desde esta carpeta, publica `main` y `develop`:

```bash
git push -u origin main
git push -u origin develop
```

3. Invita al equipo en **Settings > Collaborators > Add people**. Cada quien debe aceptar la invitación.

Si es la primera vez que usas Git en tu computadora, antes del commit configura tu nombre y correo:

```bash
git config --global user.name "Tu nombre"
git config --global user.email "tu-correo@ejemplo.com"
```

## 2. Descargar el proyecto (los demás)

```bash
git clone https://github.com/TU-USUARIO/proyecto-prueba-github.git
cd proyecto-prueba-github
```

## 3. Cómo trabajar cada cambio

`main` contiene la versión estable y `develop` integra el trabajo del equipo. Nadie trabaja directamente en esas ramas. Cada persona crea una rama por tarea desde `develop`:

```bash
git switch develop
git pull origin develop
git switch -c feature/mi-nombre-que-voy-a-hacer
# ...edita los archivos...
git add .
git commit -m "Describe el cambio"
git push -u origin feature/mi-nombre-que-voy-a-hacer
```

En GitHub, abre un pull request de tu rama hacia `develop`, pide revisión a un compañero y, cuando lo apruebe, intégralo. Cuando el equipo quiera publicar una versión estable, abre un pull request de `develop` hacia `main`.

## 4. Ejercicios

### Ejercicio 1: preséntate (todos)

En `js/equipo.js` cambia solo tu línea por tu nombre y rol. Si otro cambió una línea vecina, puede aparecer un conflicto: resuélvelo como en el ejercicio 2.

### Ejercicio 2: provocar y resolver un conflicto (en pareja)

1. Los dos parten del mismo `develop` y crean su propia rama.
2. Los dos cambian el texto de `<h1>` en `index.html`, cada uno con un título distinto.
3. Ambos abren su pull request. El primero se une sin problema; el segundo muestra conflicto.
4. La segunda persona lo resuelve en su rama:

```bash
git fetch origin
git merge origin/develop
```

5. En `index.html` aparecen las marcas `<<<<<<<`, `=======` y `>>>>>>>`. Deja el título que acuerden, borra las marcas y ejecuta:

```bash
git add index.html
git commit -m "Resuelve conflicto del título"
git push
```

### Ejercicio 3: corregir un error (una persona)

El contador de pendientes también cuenta las tareas ya hechas.

1. Crea un *issue* en GitHub que describa el error.
2. Corrige `contarPendientes` en `js/tareas.js`.
3. En `pruebas/tareas.test.js` quita `{ todo: true }, ` de la última prueba.
4. Escribe `Closes #1` (con el número de tu issue) en el pull request: el issue se cierra solo al unirlo.

### Ejercicio 4: agregar una mejora (uno por persona)

- Filtro para ver todas, pendientes o hechas.
- Fecha límite en cada tarea.
- Guardar las tareas con `localStorage` para no perderlas al recargar.
- Modo oscuro.
- Buscador de tareas.

## Pruebas

GitHub ejecuta las pruebas en cada pull request y muestra el resultado ahí mismo. Para correrlas en tu computadora necesitas Node.js 20 o posterior:

```bash
npm test
```

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura de la página |
| `css/estilos.css` | Colores y diseño |
| `js/equipo.js` | Lista de integrantes |
| `js/tareas.js` | Lógica de las tareas |
| `js/app.js` | Conexión entre la lógica y la página |
| `pruebas/` | Pruebas automáticas |
| `.github/` | Plantilla de pull request y ejecución de pruebas |
