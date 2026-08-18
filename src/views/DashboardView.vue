<script setup>
import { computed, ref } from "vue";
import StatCard from "../components/StatCard.vue";
import TodoList from "../components/TodoList.vue";

// Recuperamos el usuario guardado durante el login.
const usuarioGuardado = localStorage.getItem("usuario");

const usuario = ref(
  usuarioGuardado
    ? JSON.parse(usuarioGuardado)
    : {
        nombre: "Usuario",
        rol: "cliente"
      }
);

// Citas de demostración.
// Posteriormente estas podrían venir de una API REST.
const citas = ref([
  {
    id: 1,
    cliente: "Carlos Pérez",
    fecha: "18/08/2026",
    hora: "10:00",
    estado: "Pendiente"
  },
  {
    id: 2,
    cliente: "María López",
    fecha: "18/08/2026",
    hora: "14:00",
    estado: "Confirmada"
  },
  {
    id: 3,
    cliente: "Juan Rodríguez",
    fecha: "19/08/2026",
    hora: "09:00",
    estado: "Completada"
  }
]);

// Calculamos cuántas citas están pendientes.
const pendientes = computed(() => {
  return citas.value.filter(
    (cita) => cita.estado === "Pendiente"
  ).length;
});

// Calculamos cuántas citas están completadas.
const completadas = computed(() => {
  return citas.value.filter(
    (cita) => cita.estado === "Completada"
  ).length;
});
</script>

<template>
  <section class="page">

    <header class="page-header">
      <div>
        <p>Panel principal</p>

        <h1>
          Hola, {{ usuario.nombre }} 👋
        </h1>

        <div
          class="dashboard-role"
          :class="usuario.rol"
        >
          <span>
            Modo:
          </span>

          <strong>
            {{
              usuario.rol === "admin"
                ? "Administrador"
                : "Cliente"
            }}
          </strong>
        </div>
      </div>
    </header>

    <!-- Tarjetas de estadísticas -->
    <section class="stats">

      <StatCard
        title="Total de citas"
        :value="citas.length"
      />

      <StatCard
        title="Pendientes"
        :value="pendientes"
      />

      <StatCard
        title="Completadas"
        :value="completadas"
      />

    </section>

    <!-- Próximas citas -->
    <section class="panel">

      <h2>Próximas citas</h2>

      <div
        v-for="cita in citas"
        :key="cita.id"
        class="appointment"
      >

        <div>
          <strong>
            {{ cita.cliente }}
          </strong>

          <p>
            {{ cita.fecha }} · {{ cita.hora }}
          </p>
        </div>

        <span
          class="status"
          :class="cita.estado.toLowerCase()"
        >
          {{ cita.estado }}
        </span>

      </div>

    </section>

    <!-- To-Do List -->
    <TodoList />

  </section>
</template>