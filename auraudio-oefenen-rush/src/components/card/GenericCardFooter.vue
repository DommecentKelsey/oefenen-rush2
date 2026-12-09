<script setup lang="ts">
// Footer van de card: melding, knop en links komen via de slot.
</script>

<template>
  <footer class="generic-card-footer">
    <slot />
  </footer>
</template>

<style scoped>
.generic-card-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-400);
}
</style>
