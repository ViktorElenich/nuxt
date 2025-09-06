<script setup lang="ts">
 const { data, pending } = await useFetch('/api/books/books');
 const books = data.value;
 console.log(books)
</script>

<template>
  <span aria-busy="true" v-if="pending">Generating your link...</span>
  <div
      class="cards"
      v-else
      v-for="book in books"
      :key="book.id"
  >
    <NuxtLink :to="`/books/${book.id}`">
      <article>
        <header>{{ book.title }}</header>
        <footer>{{ book.authors.join(', ') }}</footer>
      </article>
    </NuxtLink>
  </div>
</template>

<style scoped>
.cards {
  color: black;
  transition: all 0.3s ease-in-out;
  a {
    text-decoration: none;
  }
  &:hover {
    transform: scale(1.01);
    box-shadow: 0 0 2rem black;
  }
}
</style>