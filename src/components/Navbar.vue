<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

// Cerramos la sesión y regresamos al login.
function cerrarSesion() {
  localStorage.removeItem("usuario");
  router.push("/login");
}
</script>

<template>
  <nav class="navbar">
    <div class="logo">
      Cita<span>App</span>
    </div>

    <div class="nav-links">
      <RouterLink to="/dashboard">
        Dashboard
      </RouterLink>

      <RouterLink to="/citas">
        Citas
      </RouterLink>

      <button @click="cerrarSesion">
        Cerrar sesión
      </button>
    </div>
  </nav>
</template>