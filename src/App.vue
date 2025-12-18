
<script setup>
import { RouterLink, RouterView } from "vue-router";
</script>




<template>
  <nav class="nav">
    <RouterLink
        to="/"
        class="px-2 py-1 rounded-md"
        active-class="active"
        exact-active-class="active"
    >
      Генератор
    </RouterLink>

    <RouterLink
        to="/palettes"
        class="px-2 py-1 rounded-md"
        active-class="active"
    >
      Библиотека
    </RouterLink>
  </nav>

  <RouterView />
</template>



<style>
.nav {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.active {
  background: #2196f3;
  color: white;
}
</style>
