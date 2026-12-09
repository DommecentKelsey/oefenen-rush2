<script setup lang="ts">
// Groep icoonlinks in de navbar (account, verlanglijst, winkelmandje); de iconen komen via de slot.
</script>

<template>
  <div class="nav-icon-links">
    <slot />
  </div>
</template>

<style scoped>
.nav-icon-links {
  display: flex;
  align-items: center;
  gap: var(--space-200);
}

.nav-icon-links :slotted(a) {
  display: flex;
  width: var(--size-icon-nav);
  height: var(--size-icon-nav);
  color: var(--color-tekst-primair);
}
</style>
