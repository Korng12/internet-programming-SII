<script setup lang="ts">
import TheWelcome from '../components/TheWelcome.vue'
console.log("hello",import.meta.env.VITE_HASURA_HTTP)
</script>

<template>
  <main>
    <TheWelcome />
  </main>
</template>
