<template>
  <NuxtLayout name="default">
    <div>
      <Header />
      <Banner
        text="Alexis Girard, 25. French designer of just about anything I love. And because it is time to do everything with love, to write and imagine the future with passion and the greatest respect for our world, I work for the common good and the harmony of the world."
        class="info__banner"
      />
      <ul>
        <li class="info__list">
          <a :href="`mailto:${config.public.email}`">
            {{ config.public.email }}</a
          >
          <span class="info__tag">#connect</span>
        </li>
        <li class="info__list">
          <a :href="config.public.instagram"> @visualclub_studio</a>
          <span class="info__tag">#instagram</span>
        </li>
        <li class="info__list">
          <span>Download my resume</span>
          <span>></span>
        </li>
        <li class="info__list">
          <Copyright class="info__copyright" />
          <span class="info__tag">#&copy;</span>
        </li>
      </ul>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
</script>

<style scoped lang="scss">
.info__banner {
  margin-top: $gutter * 4;
  border-top: 0;
}

.info__list {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid $colorAlt;
  align-items: center;
  height: 40px;
  padding: 0 $gutter * 2;
}

.info__tag {
  color: $colorAlt;
}
</style>
