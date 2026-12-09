<script setup lang="ts">
// Header van de card: de tekst komt via de slot.
</script>

<template>
  <header class="generic-card-header">
    <slot />
  </header>
</template>

<style scoped>
.generic-card-header {
  max-width: var(--layout-card-text-width);
  text-align: center;
  font-family: var(--font-family);
  font-size: var(--font-size-intro);
  font-weight: var(--font-weight-regular);
  line-height: var(--line-height-intro);
  letter-spacing: var(--letter-spacing-intro);
  color: var(--color-tekst-primair);
}
</style>
