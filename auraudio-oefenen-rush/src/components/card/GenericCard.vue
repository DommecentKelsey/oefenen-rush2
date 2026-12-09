<script setup lang="ts">
// Herbruikbare card: alle inhoud komt via de default slot.
</script>

<template>
  <section class="generic-card">
    <slot />
  </section>
</template>

<style scoped>
.generic-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-600);
  padding: var(--space-2000) var(--space-600) var(--space-1200);
  background-color: var(--color-achtergrond);
}
</style>
