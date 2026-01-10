<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'
</script>

<template>
  <div id="app-layout">
    <Navbar />

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<style>
/* Global styles for your lab project */
body {
  font-family: sans-serif;
  margin: 0;
}
.content {
  padding: 20px;
}
</style>