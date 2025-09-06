<script setup lang="ts">

</script>

<template>
  <div class="header">
    <div class="header__body container">
      <nav class="header__menu">
        <ul class="header__menu-list">
          <li class="header__menu-item">
            <NuxtLink to="/books" class="header__menu-link">Books</NuxtLink>
          </li>
          <li class="header__menu-item">
            <NuxtLink to="/about" class="header__menu-link">About Us</NuxtLink>
          </li>
          <li class="header__menu-item">
            <NuxtLink to="/contacts" class="header__menu-link">Contacts</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.header {
  height: 100px;
}
a {
  color: #fff;
}
</style>