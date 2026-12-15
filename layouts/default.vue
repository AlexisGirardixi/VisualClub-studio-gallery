<script setup>
const head = useLocaleHead({
  dir: true,
  key: 'id',
  seo: true,
})
const asset = usePublicAsset()
</script>

<template>
  <div>
    <Html :lang="head.htmlAttrs.lang" :dir="head.htmlAttrs.dir">
      <Head>
        <Title>VisualClub-studio Gallery</Title>
        <template v-for="link in head.link" :key="link.id">
          <Link
            :id="link.id"
            :rel="link.rel"
            :href="link.href"
            :hreflang="link.hreflang"
          />
        </template>
        <Link
          rel="icon"
          type="image/png"
          :href="asset('/picture/favicon.png')"
        />
        <Meta
          name="description"
          content="VisualClub-studio est une agence créative œuvrant à l'international depuis Lille Paris et Montréal. Entouré d’une communauté créative multidisciplinaire, nous pensons, créons et vous remettons tous les livrables en mains propres dans un temps record"
        />
        <template v-for="meta in head.meta" :key="meta.id">
          <Meta
            :id="meta.id"
            :property="meta.property"
            :content="meta.content"
          />
        </template>
      </Head>
      <Body>
        <slot />
      </Body>
    </Html>
  </div>
</template>
