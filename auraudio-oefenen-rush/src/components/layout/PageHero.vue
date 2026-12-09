<script setup lang="ts">
// Lichtgrijze hero met de paginatitel via de slot.
</script>

<template>
  <div class="page-hero">
    <h1 class="page-hero__title">
      <slot />
    </h1>
  </div>
</template>

<style scoped>
.page-hero {
  display: flex;
  align-items: flex-end;
  height: var(--layout-hero-height);
  padding: 0 var(--layout-inset) var(--space-600);
  background-color: var(--color-lichtgrijs);
}

.page-hero__title {
  font-family: var(--font-family);
  font-size: var(--font-size-display-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-display-xl);
  letter-spacing: var(--letter-spacing-display-xl);
  color: var(--color-tekst-primair);
}
</style>
