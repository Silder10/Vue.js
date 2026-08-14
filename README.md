# Mi To-Do List

Aplicación web sencilla desarrollada con **Vue.js 3** y **Vite** para crear, organizar y administrar tareas.

## Descripción

Este proyecto es una aplicación de lista de tareas que permite al usuario:

- Agregar nuevas tareas.
- Marcar tareas como completadas.
- Eliminar tareas individuales.
- Filtrar tareas entre todas, pendientes y completadas.
- Consultar estadísticas de las tareas.
- Eliminar todas las tareas completadas.
- Guardar las tareas en el navegador mediante `localStorage`.

## Tecnologías

- **Vue.js 3**
- **Vite**
- **JavaScript**
- **HTML5**
- **CSS3**

## Conceptos de Vue utilizados

El proyecto utiliza algunas características fundamentales de Vue, entre ellas:

- `ref()` para manejar datos reactivos.
- `computed()` para generar datos derivados y filtros.
- `watch()` para guardar automáticamente los cambios.
- `v-model` para enlazar los campos de la interfaz con los datos.
- `v-for` para mostrar dinámicamente las tareas.
- `v-if` para mostrar diferentes estados de la aplicación.
- Eventos como `@click` y `@keyup.enter`.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Silder10/Vue.js.git
```

Entrar al proyecto:

```bash
cd Vue.js
```

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
```

## Autores

**Silder Nieto y Jesús Bautista**
