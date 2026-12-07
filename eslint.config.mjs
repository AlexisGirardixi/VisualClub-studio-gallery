import prettierRecommended from 'eslint-plugin-prettier/recommended'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(prettierRecommended, {
  rules: {
    'vue/multi-word-component-names': 'off',
  },
})
