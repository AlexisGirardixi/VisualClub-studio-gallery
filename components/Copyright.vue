<i18n>
  {
    "en": {
      "copyRight": "All rights reserved"
    },
    "fr": {
      "copyRight": "Tous droits réservés"
    }
  }
</i18n>

<template>
  <footer class="copyright">
    <p class="copyright__copyright">
      &copy; Alexis Girard {{ copyrightData.localTime }} -
      {{ t('copyRight') }}
    </p>
  </footer>
</template>

<script lang="ts" setup>
const { t } = useI18n()

const copyrightData = reactive({
  localTime: 2022,
})

const event = new Date()
copyrightData.localTime = event.getFullYear()
</script>

<style scoped lang="scss">
.copyright {
  margin: $gutter 0;
}

.copyright__copyright {
  font-size: $fontSize * 1.2;
  text-align: center;
}
</style>
