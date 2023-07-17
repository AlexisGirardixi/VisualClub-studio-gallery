<template>
  <div class="choiceLanguage">
    <div>
      <NuxtLink
        :to="localePath('/')"
        class="choiceLanguage__item"
        :class="{
          'choiceLanguage__item--active':
            route.path === '/' || route.path === '/fr',
        }"
        >Work</NuxtLink
      >
      <NuxtLink
        :to="localePath('/info')"
        class="choiceLanguage__item"
        :class="{
          'choiceLanguage__item--active':
            route.path === '/info' || route.path === '/fr/info',
        }"
        >Info</NuxtLink
      >
    </div>
    <div>
      <NuxtLink
        v-for="item in locales"
        :key="item.code"
        :to="switchLocalePath(item.code)"
        class="choiceLanguage__button choiceLanguage__item"
        :class="{
          'choiceLanguage__button--active': item.code === locale,
        }"
      >
        <span>{{ item.name }} </span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
const { locales, locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()
const route = useRoute()
</script>

<style scoped lang="scss">
.choiceLanguage {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: $colorLight;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 39px;
  padding: 0 $gutter;
  border-bottom: solid 1px $colorAlt;
  text-transform: uppercase;
  z-index: 1;
}

.choiceLanguage__item {
  margin: 0 $gutter;

  &--active {
    text-decoration: underline;
  }
}
.choiceLanguage__button {
  color: #b9b9b9;
  &--active {
    text-decoration: underline;
    color: #232323;
  }
}
</style>
