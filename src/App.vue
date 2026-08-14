<script setup>
import { ref } from "vue";

const nuevaTarea = ref("");

const tareas = ref([]);

function agregarTarea() {
  if (nuevaTarea.value.trim() === "") {
    return;
  }

  tareas.value.push({
    texto: nuevaTarea.value,
    completada: false
  });

  nuevaTarea.value = "";
}

function eliminarTarea(indice) {
  tareas.value.splice(indice, 1);
}
</script>

<template>
  <main>
    <h1>Mi To-Do List</h1>

    <input
      v-model="nuevaTarea"
      type="text"
      placeholder="Escribe una tarea..."
    />

    <button @click="agregarTarea">
      Agregar
    </button>

    <ul>
      <li v-for="(tarea, indice) in tareas" :key="indice">
        <input
          v-model="tarea.completada"
          type="checkbox"
        />

        <span>
          {{ tarea.texto }}
        </span>

        <button @click="eliminarTarea(indice)">
          Eliminar
        </button>
      </li>
    </ul>
  </main>
</template>