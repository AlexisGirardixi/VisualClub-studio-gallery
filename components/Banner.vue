<template>
  <div class="banner">
    <p v-for="n in 3" :key="n" class="banner__text" :class="animationClass">
      <span class="banner__item"> {{ props.text }}</span>
    </p>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  text: string
}>()

const animationClass = ref('')

watch(
  () => props.text,
  () => {
    animationClass.value = 'reset-animation'
    setTimeout(() => {
      animationClass.value = ''
    }, 10)
  },
)
</script>

<style scoped lang="scss">
.banner {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  white-space: nowrap;
  width: 100%;
  overflow: hidden;
  border-top: 1px solid $colorAlt;
  border-bottom: 1px solid $colorAlt;
  font-size: 12px;
}

.banner__item {
  width: auto;
  padding: 0 $gutter * 0.7;
}

.banner__text {
  animation: animate 40s linear infinite 5s;
  animation-delay: 5s;
  margin-left: $gutter * 1.5;
}

.reset-animation {
  animation-name: none;
}

@keyframes animate {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(-100%);
  }
}
</style>
