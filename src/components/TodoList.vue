<script setup>
import { computed, ref } from "vue";

// Lista de tareas.
const tareas = ref([
  {
    id: 1,
    texto: "Revisar las citas del día",
    completada: true
  },
  {
    id: 2,
    texto: "Contactar al cliente",
    completada: false
  }
]);

// Nueva tarea escrita por el usuario.
const nuevaTarea = ref("");

// Agrega una tarea.
function agregarTarea() {
  if (!nuevaTarea.value.trim()) {
    return;
  }

  tareas.value.push({
    id: Date.now(),
    texto: nuevaTarea.value,
    completada: false
  });

  nuevaTarea.value = "";
}

// Elimina una tarea.
function eliminarTarea(id) {
  tareas.value = tareas.value.filter(
    (tarea) => tarea.id !== id
  );
}

// Calculamos las tareas pendientes.
const pendientes = computed(() => {
  return tareas.value.filter(
    (tarea) => !tarea.completada
  ).length;
});
</script>

<template>
  <section class="panel">

    <div class="todo-header">
      <div>
        <h2>Mis tareas</h2>

        <p>
          {{ pendientes }} pendientes
        </p>
      </div>
    </div>

    <form
      class="todo-form"
      @submit.prevent="agregarTarea"
    >

      <input
        v-model="nuevaTarea"
        placeholder="Nueva tarea..."
      />

      <button>
        Agregar
      </button>

    </form>

    <div class="todo-list">

      <div
        v-for="tarea in tareas"
        :key="tarea.id"
        class="todo-item"
      >

        <label>
          <input
            v-model="tarea.completada"
            type="checkbox"
          />

          <span
            :class="{ completed: tarea.completada }"
          >
            {{ tarea.texto }}
          </span>
        </label>

        <button
          @click="eliminarTarea(tarea.id)"
        >
          🗑️
        </button>

      </div>

    </div>

  </section>
</template>