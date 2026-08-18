<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// Recuperamos la información del usuario
// guardada durante el inicio de sesión.
const usuarioGuardado = localStorage.getItem("usuario");

// Convertimos el texto guardado en un objeto.
// Si no existe ningún usuario, utilizamos null.
const usuario = computed(() => {
  if (!usuarioGuardado) {
    return null;
  }

  return JSON.parse(usuarioGuardado);
});

// Determinamos el estilo dependiendo del rol.
const claseRol = computed(() => {
  if (!usuario.value) {
    return "";
  }

  return usuario.value.rol === "admin"
    ? "admin-theme"
    : "cliente-theme";
});

// Cerramos la sesión.
function cerrarSesion() {
  // Eliminamos el usuario guardado.
  localStorage.removeItem("usuario");

  // Regresamos al login.
  router.push("/login");
}
</script>

<template>
  <!--
    El Navbar solamente muestra información
    si existe un usuario autenticado.
  -->
  <nav
    v-if="usuario"
    class="navbar"
    :class="claseRol"
  >

    <!-- Logo -->
    <div class="logo">
      Cita<span>App</span>
    </div>

    <div class="nav-user">

      <!-- Información del usuario -->
      <div class="user-info">

        <strong>
          {{ usuario.nombre }}
        </strong>

        <!--
          Mostramos el rol real del usuario.
        -->
        <span
          class="role-badge"
          :class="usuario.rol"
        >
          {{
            usuario.rol === "admin"
              ? "ADMINISTRADOR"
              : "CLIENTE"
          }}
        </span>

      </div>

      <!-- Navegación -->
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

    </div>

  </nav>
</template>