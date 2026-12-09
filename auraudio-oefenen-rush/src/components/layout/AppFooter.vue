<script setup lang="ts">
// Footer: merknaam, linkkolommen en sociale iconen komen via named slots.
</script>

<template>
  <footer class="app-footer">
    <div class="app-footer__main">
      <p class="app-footer__brand"><slot name="brand" /></p>
      <div class="app-footer__columns">
        <slot />
      </div>
    </div>
    <div class="app-footer__bottom">
      <slot name="social" />
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  margin-top: var(--space-600);
}

.app-footer__main {
  display: flex;
  align-items: flex-start;
  gap: var(--layout-footer-gap);
  min-height: var(--layout-footer-min-height);
  padding: var(--space-800) var(--space-800) var(--space-4000);
  border-top: var(--stroke-border) solid var(--color-border-default);
  background-color: var(--color-lichtgrijs);
}

.app-footer__brand {
  width: var(--layout-footer-column);
  padding: 0 calc(var(--layout-inset) - var(--space-600));
  font-family: var(--font-family);
  font-size: var(--font-size-display-sm);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-display-sm);
  color: var(--color-tekst-primair);
}

.app-footer__columns {
  display: flex;
  gap: var(--space-400);
}

.app-footer__bottom {
  display: flex;
  align-items: center;
  gap: var(--space-400);
  height: var(--layout-bottom-bar-height);
  padding-left: var(--layout-bottom-bar-inset);
  border-top: var(--stroke-border) solid var(--color-rand);
  background-color: var(--color-blauwgrijs);
}

.app-footer__bottom :slotted(a) {
  display: flex;
  width: var(--size-icon-social);
  height: var(--size-icon-social);
  color: var(--color-tekst-primair);
}
</style>
