<template>
  <NuxtLayout name="default">
    <div class="home">
      <Header />
      <Project class="home__main" />
      <Copyright />
    </div>
  </NuxtLayout>
</template>

<script lang="ts" setup></script>

<style scoped lang="scss">
.home {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.home__main {
  flex-grow: 1;
}
</style>
