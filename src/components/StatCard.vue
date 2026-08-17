<script setup>
// Recibimos información desde DashboardView.vue.
//
// Por ejemplo:
//
// <StatCard
//   title="Total de citas"
//   :value="citas.length"
// />
//
// "title" será el nombre de la estadística.
// "value" será el número que queremos mostrar.

defineProps({
  title: {
    type: String,
    required: true
  },

  value: {
    type: [Number, String],
    required: true
  }
});
</script>

<template>
  <!--
    Tarjeta reutilizable para mostrar
    una estadística de la aplicación.
  -->
  <article class="stat-card">

    <span class="stat-title">
      {{ title }}
    </span>

    <strong class="stat-value">
      {{ value }}
    </strong>

  </article>
</template>