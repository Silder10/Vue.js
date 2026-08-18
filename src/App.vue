<script setup>
import Navbar from "./components/Navbar.vue";
import { useRoute } from "vue-router";

// Obtenemos la ruta actual.
const route = useRoute();
</script>

<template>
  <!--
    El Navbar solamente aparece cuando
    NO estamos en la pantalla de login.

    De esta manera, cuando nadie ha iniciado
    sesión, no mostramos información de ningún usuario.
  -->
  <Navbar v-if="route.path !== '/login'" />

  <main>
    <RouterView />
  </main>
</template>