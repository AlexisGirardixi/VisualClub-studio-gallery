<i18n>
{
  "en": {
    "resume": "resume-Girard-Alexis.pdf",
    "text": "Download my resume"
  }, 
  "fr": {
    "resume": "CV-Girard-Alexis.pdf",
    "text": "Télécharger mon CV"
  }
}

</i18n>

<template>
  <nuxt-link
    :to="asset('/downloadFiles/Resume.pdf')"
    external
    :download="t('resume')"
    target="_blank"
    rel="noopener noreferrer"
    class="downloadFile"
  >
    {{ t('text') }}
  </nuxt-link>
</template>

<script setup lang="ts">
const { t } = useI18n()
const asset = usePublicAsset()
</script>

<style scoped lang="scss">
.downloadFile {
  text-decoration: underline;
}
</style>
