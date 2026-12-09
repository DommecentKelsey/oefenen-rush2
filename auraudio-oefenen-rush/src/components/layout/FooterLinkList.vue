<script setup lang="ts">
// Kolom in de footer: titel via prop, de <li>-items via de slot.
defineProps<{ title: string }>()
</script>

<template>
  <div class="footer-link-list">
    <h2 class="footer-link-list__title">{{ title }}</h2>
    <ul class="footer-link-list__items">
      <slot />
    </ul>
  </div>
</template>

<style scoped>
.footer-link-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-300);
  width: var(--layout-footer-column);
}

.footer-link-list__title {
  padding-bottom: var(--space-400);
  font-family: var(--font-family);
  font-size: var(--font-size-text-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-text-xl);
  color: var(--color-text-default);
}

.footer-link-list__items {
  display: flex;
  flex-direction: column;
  gap: var(--space-300);
  padding: 0;
  list-style: none;
}

.footer-link-list__items :slotted(li),
.footer-link-list__items :slotted(a) {
  font-family: var(--font-family);
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-regular);
  line-height: var(--line-height-body);
  color: var(--color-text-default);
  text-decoration: none;
}
</style>
