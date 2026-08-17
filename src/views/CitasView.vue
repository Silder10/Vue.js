<script setup>
import { ref } from "vue";

// Lista inicial de citas.
// En una aplicación real estos datos
// vendrían desde una API REST.
const citas = ref([
  {
    id: 1,
    cliente: "Carlos Pérez",
    fecha: "18/08/2026",
    hora: "10:00",
    servicio: "Consulta general",
    estado: "Pendiente"
  },
  {
    id: 2,
    cliente: "María López",
    fecha: "18/08/2026",
    hora: "14:00",
    servicio: "Asesoría",
    estado: "Confirmada"
  }
]);

// Variables utilizadas por el formulario.
const cliente = ref("");
const fecha = ref("");
const hora = ref("");
const servicio = ref("");

// Agrega una nueva cita a la lista.
function agregarCita() {
  // Comprobamos que todos los campos
  // tengan información.
  if (
    !cliente.value ||
    !fecha.value ||
    !hora.value ||
    !servicio.value
  ) {
    return;
  }

  // Creamos la nueva cita.
  citas.value.push({
    id: Date.now(),
    cliente: cliente.value,
    fecha: fecha.value,
    hora: hora.value,
    servicio: servicio.value,
    estado: "Pendiente"
  });

  // Limpiamos el formulario después de agregar.
  cliente.value = "";
  fecha.value = "";
  hora.value = "";
  servicio.value = "";
}

// Elimina una cita utilizando su ID.
function eliminarCita(id) {
  citas.value = citas.value.filter(
    (cita) => cita.id !== id
  );
}

// Cambia el estado de una cita.
function cambiarEstado(cita) {
  if (cita.estado === "Pendiente") {
    cita.estado = "Confirmada";
  } else if (cita.estado === "Confirmada") {
    cita.estado = "Completada";
  } else {
    cita.estado = "Pendiente";
  }
}
</script>

<template>
  <section class="page">

    <!-- Encabezado -->
    <header class="page-header">
      <div>
        <p>Administración</p>

        <h1>Mis citas</h1>

        <span>
          Gestiona las citas de tus clientes.
        </span>
      </div>
    </header>

    <!-- Formulario para crear una cita -->
    <section class="panel">

      <h2>Nueva cita</h2>

      <form
        class="appointment-form"
        @submit.prevent="agregarCita"
      >

        <div class="form-group">
          <label for="cliente">
            Cliente
          </label>

          <input
            id="cliente"
            v-model="cliente"
            type="text"
            placeholder="Nombre del cliente"
          />
        </div>

        <div class="form-group">
          <label for="fecha">
            Fecha
          </label>

          <input
            id="fecha"
            v-model="fecha"
            type="date"
          />
        </div>

        <div class="form-group">
          <label for="hora">
            Hora
          </label>

          <input
            id="hora"
            v-model="hora"
            type="time"
          />
        </div>

        <div class="form-group">
          <label for="servicio">
            Servicio
          </label>

          <input
            id="servicio"
            v-model="servicio"
            type="text"
            placeholder="Tipo de servicio"
          />
        </div>

        <button
          class="primary-button"
          type="submit"
        >
          + Agregar cita
        </button>

      </form>

    </section>

    <!-- Lista de citas -->
    <section class="panel">

      <div class="section-title">
        <div>
          <h2>Citas registradas</h2>

          <p>
            {{ citas.length }} cita(s) registrada(s)
          </p>
        </div>
      </div>

      <!--
        Si existen citas, mostramos la lista.
      -->
      <div
        v-if="citas.length > 0"
        class="appointments-list"
      >

        <article
          v-for="cita in citas"
          :key="cita.id"
          class="appointment-card"
        >

          <div class="appointment-info">

            <h3>
              {{ cita.cliente }}
            </h3>

            <p>
              {{ cita.servicio }}
            </p>

            <small>
              📅 {{ cita.fecha }} · 🕐 {{ cita.hora }}
            </small>

          </div>

          <div class="appointment-actions">

            <!--
              Al pulsar el estado cambiamos
              entre Pendiente, Confirmada
              y Completada.
            -->
            <button
              class="status"
              :class="cita.estado.toLowerCase()"
              @click="cambiarEstado(cita)"
            >
              {{ cita.estado }}
            </button>

            <button
              class="delete-button"
              title="Eliminar cita"
              @click="eliminarCita(cita.id)"
            >
              🗑️
            </button>

          </div>

        </article>

      </div>

      <!--
        Si no hay citas mostramos este mensaje.
      -->
      <div v-else class="empty">
        <div class="empty-icon">
          📅
        </div>

        <h2>No hay citas</h2>

        <p>
          Agrega una nueva cita utilizando el formulario.
        </p>
      </div>

    </section>

  </section>
</template>