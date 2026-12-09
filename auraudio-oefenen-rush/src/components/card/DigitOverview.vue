<script setup lang="ts">
// Rij met cijfervakjes: de SingleDigit-componenten komen via de slot.
</script>

<template>
  <div class="digit-overview" role="group" aria-label="Verificatiecode">
    <slot />
  </div>
</template>

<style scoped>
.digit-overview {
  display: flex;
  justify-content: center;
  gap: var(--space-600);
  padding: var(--space-200);
}
</style>
