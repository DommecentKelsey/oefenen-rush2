<script setup lang="ts">
// Sfeerfoto over de volle breedte met 20% zwarte overlay (Figma "Image").
import bannerImage from '@/assets/images/hero-banner.jpg'
</script>

<template>
  <div class="image-banner">
    <img class="image-banner__image" :src="bannerImage" alt="" width="1440" height="344" />
  </div>
</template>

<style scoped>
.image-banner {
  position: relative;
  height: var(--layout-banner-height);
  overflow: hidden;
}

.image-banner__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-banner::after {
  content: '';
  position: absolute;
  inset: 0;
  background-color: var(--color-overlay);
}
</style>
