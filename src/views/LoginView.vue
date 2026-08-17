<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

// Variables reactivas para los campos del formulario.
const usuario = ref("");
const contraseña = ref("");

// Mensaje que mostraremos si los datos son incorrectos.
const error = ref("");

const router = useRouter();

function iniciarSesion() {
  // Comprobamos las credenciales de demostración.
  if (
    usuario.value === "admin" &&
    contraseña.value === "1234"
  ) {
    // Guardamos el usuario para mantener la sesión.
    localStorage.setItem(
      "usuario",
      JSON.stringify({
        nombre: "Administrador",
        rol: "admin"
      })
    );

    router.push("/dashboard");
    return;
  }

  if (
    usuario.value === "cliente" &&
    contraseña.value === "1234"
  ) {
    localStorage.setItem(
      "usuario",
      JSON.stringify({
        nombre: "Cliente",
        rol: "cliente"
      })
    );

    router.push("/dashboard");
    return;
  }

  error.value = "Usuario o contraseña incorrectos.";
}
</script>

<template>
  <section class="login-page">
    <div class="login-card">

      <h1>Cita<span>App</span></h1>

      <p>Administración de citas</p>

      <form @submit.prevent="iniciarSesion">

        <label>Usuario</label>

        <input
          v-model="usuario"
          type="text"
          placeholder="admin o cliente"
        />

        <label>Contraseña</label>

        <input
          v-model="contraseña"
          type="password"
          placeholder="1234"
        />

        <button type="submit">
          Iniciar sesión
        </button>

      </form>

      <p v-if="error" class="error">
        {{ error }}
      </p>

      <small>
        Admin: admin / 1234<br />
        Cliente: cliente / 1234
      </small>

    </div>
  </section>
</template>