<script setup>
import Navbar from "./components/Navbar.vue";
</script>

<template>
  <!--
    La barra de navegación aparece en la aplicación.
  -->
  <Navbar />

  <!--
    RouterView muestra la vista correspondiente
    a la URL actual.
  -->
  <main>
    <RouterView />
  </main>
</template>