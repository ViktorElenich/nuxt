<script setup lang="ts">
  const { id } = useRoute().params;
  const { data, pending } = useFetch(`/api/books/${id}`);
  const book = data.value;
  console.log(data)
  console.log(book)
</script>

<template>
  <span aria-busy="true" v-if="pending">Загрузка...</span>
  <div class="card" v-else>
    <article>
      <header>{{}}</header>
      <footer>{{  }}</footer>
    </article>
  </div>
</template>

<style scoped>
.card {
  color: black;
}
</style>