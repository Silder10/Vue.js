# App.vue

<script setup>
import { computed, ref, watch } from "vue";

// Texto que escribe el usuario en el campo de nueva tarea.
const nuevaTarea = ref("");

// Lista de tareas.
const tareas = ref([]);

// Filtro actualmente seleccionado.
const filtro = ref("todas");

// Carga las tareas guardadas anteriormente.
const tareasGuardadas = localStorage.getItem("tareas");

if (tareasGuardadas) {
  tareas.value = JSON.parse(tareasGuardadas);
}

// Guarda automáticamente las tareas cuando cambian.
watch(
  tareas,
  (nuevasTareas) => {
    localStorage.setItem("tareas", JSON.stringify(nuevasTareas));
  },
  { deep: true }
);

// Agrega una nueva tarea.
function agregarTarea() {
  const texto = nuevaTarea.value.trim();

  if (!texto) {
    return;
  }

  tareas.value.push({
    id: Date.now(),
    texto: texto,
    completada: false
  });

  nuevaTarea.value = "";
}

// Elimina una tarea.
function eliminarTarea(id) {
  tareas.value = tareas.value.filter((tarea) => tarea.id !== id);
}

// Elimina todas las tareas completadas.
function eliminarCompletadas() {
  tareas.value = tareas.value.filter((tarea) => !tarea.completada);
}

// Devuelve las tareas según el filtro seleccionado.
const tareasFiltradas = computed(() => {
  if (filtro.value === "pendientes") {
    return tareas.value.filter((tarea) => !tarea.completada);
  }

  if (filtro.value === "completadas") {
    return tareas.value.filter((tarea) => tarea.completada);
  }

  return tareas.value;
});

// Cantidad de tareas pendientes.
const tareasPendientes = computed(() => {
  return tareas.value.filter((tarea) => !tarea.completada).length;
});

// Cantidad de tareas completadas.
const tareasCompletadas = computed(() => {
  return tareas.value.filter((tarea) => tarea.completada).length;
});
</script>

<template>
  <main class="app">
    <section class="todo-container">
      <!-- Encabezado -->
      <header class="header">
        <div>
          <p class="subtitle">ORGANIZA TU DÍA</p>
          <h1>Mi To-Do List</h1>
        </div>

        <div class="total">
          <strong>{{ tareasPendientes }}</strong>
          <span>pendientes</span>
        </div>
      </header>

      <!-- Campo para agregar tareas -->
      <div class="input-container">
        <input
          v-model="nuevaTarea"
          type="text"
          placeholder="¿Qué necesitas hacer?"
          @keyup.enter="agregarTarea"
        />

        <button class="add-button" @click="agregarTarea">
          + Agregar
        </button>
      </div>

      <!-- Estadísticas -->
      <div class="stats">
        <div class="stat">
          <span>Total</span>
          <strong>{{ tareas.length }}</strong>
        </div>

        <div class="stat">
          <span>Pendientes</span>
          <strong>{{ tareasPendientes }}</strong>
        </div>

        <div class="stat">
          <span>Completadas</span>
          <strong>{{ tareasCompletadas }}</strong>
        </div>
      </div>

      <!-- Filtros -->
      <div class="filters">
        <button
          :class="{ active: filtro === 'todas' }"
          @click="filtro = 'todas'"
        >
          Todas
        </button>

        <button
          :class="{ active: filtro === 'pendientes' }"
          @click="filtro = 'pendientes'"
        >
          Pendientes
        </button>

        <button
          :class="{ active: filtro === 'completadas' }"
          @click="filtro = 'completadas'"
        >
          Completadas
        </button>
      </div>

      <!-- Lista de tareas -->
      <div class="task-list">
        <div v-if="tareasFiltradas.length === 0" class="empty">
          <div class="empty-icon">✓</div>

          <h2>No hay tareas</h2>

          <p>
            {{
              filtro === "completadas"
                ? "Todavía no has completado ninguna tarea."
                : filtro === "pendientes"
                  ? "No tienes tareas pendientes."
                  : "Agrega una tarea para comenzar."
            }}
          </p>
        </div>

        <div
          v-for="tarea in tareasFiltradas"
          :key="tarea.id"
          class="task"
          :class="{ completed: tarea.completada }"
        >
          <label class="task-content">
            <input
              v-model="tarea.completada"
              type="checkbox"
            />

            <span class="checkmark"></span>

            <span class="task-text">
              {{ tarea.texto }}
            </span>
          </label>

          <button
            class="delete-button"
            title="Eliminar tarea"
            @click="eliminarTarea(tarea.id)"
          >
            🗑️
          </button>
        </div>
      </div>

      <!-- Pie -->
      <footer v-if="tareasCompletadas > 0" class="footer">
        <span>
          {{ tareasCompletadas }} tarea(s) completada(s)
        </span>

        <button @click="eliminarCompletadas">
          Limpiar completadas
        </button>
      </footer>
    </section>
  </main>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f1f5f9;
  color: #172033;
}

button,
input {
  font: inherit;
}

button {
  cursor: pointer;
}

.app {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 60px 20px;
}

.todo-container {
  width: 100%;
  max-width: 700px;
  background: white;
  border-radius: 24px;
  padding: 35px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);
}

/* Encabezado */

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.subtitle {
  margin: 0 0 6px;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
  color: #64748b;
}

h1 {
  margin: 0;
  font-size: 34px;
}

.total {
  text-align: center;
  background: #eef2ff;
  padding: 12px 18px;
  border-radius: 15px;
}

.total strong {
  display: block;
  font-size: 25px;
}

.total span {
  font-size: 12px;
  color: #64748b;
}

/* Entrada */

.input-container {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

.input-container input {
  flex: 1;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  padding: 14px 16px;
  outline: none;
}

.input-container input:focus {
  border-color: #6366f1;
}

.add-button {
  border: none;
  border-radius: 12px;
  padding: 0 20px;
  background: #6366f1;
  color: white;
  font-weight: bold;
}

.add-button:hover {
  background: #4f46e5;
}

/* Estadísticas */

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 25px;
}

.stat {
  padding: 15px;
  border-radius: 14px;
  background: #f8fafc;
}

.stat span {
  display: block;
  color: #64748b;
  font-size: 13px;
}

.stat strong {
  font-size: 22px;
}

/* Filtros */

.filters {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.filters button {
  border: none;
  background: transparent;
  color: #64748b;
  padding: 9px 15px;
  border-radius: 10px;
}

.filters button:hover {
  background: #f1f5f9;
}

.filters button.active {
  background: #6366f1;
  color: white;
}

/* Tareas */

.task-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.task {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  transition: 0.2s;
}

.task:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.task-content {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  cursor: pointer;
}

.task-content input {
  width: 18px;
  height: 18px;
}

.task-text {
  font-size: 16px;
}

.task.completed .task-text {
  text-decoration: line-through;
  color: #94a3b8;
}

.delete-button {
  border: none;
  background: transparent;
  font-size: 17px;
  padding: 8px;
  border-radius: 8px;
}

.delete-button:hover {
  background: #fee2e2;
}

/* Estado vacío */

.empty {
  text-align: center;
  padding: 45px 20px;
  color: #64748b;
}

.empty-icon {
  width: 55px;
  height: 55px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #eef2ff;
  color: #6366f1;
  font-size: 25px;
  font-weight: bold;
}

.empty h2 {
  margin-bottom: 5px;
  color: #172033;
}

/* Pie */

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
  color: #64748b;
  font-size: 14px;
}

.footer button {
  border: none;
  background: transparent;
  color: #ef4444;
  font-weight: bold;
}

/* Responsive */

@media (max-width: 600px) {
  .app {
    padding: 20px 12px;
  }

  .todo-container {
    padding: 22px;
    border-radius: 18px;
  }

  .header {
    align-items: flex-start;
  }

  h1 {
    font-size: 27px;
  }

  .input-container {
    flex-direction: column;
  }

  .add-button {
    padding: 13px;
  }

  .stats {
    grid-template-columns: 1fr;
  }

  .footer {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
}
</style>
