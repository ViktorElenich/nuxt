<script setup lang="ts">

</script>

<template>
  <Header />
  <main class="container">
    <slot />
  </main>
  <Footer />
</template>

<style>
body {
  background: var(--pico-secondary);
  color: #fff;
  font: inherit;
}
main {
  flex-grow: 1;
}
#__nuxt {
 display: flex;
 flex-direction: column;
 height: 100vh;
}
.container {
  margin: 0 auto;
}
</style>