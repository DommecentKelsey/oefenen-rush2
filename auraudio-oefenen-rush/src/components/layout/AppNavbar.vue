<script setup lang="ts">
// Navbar: logo, links en acties (iconen + ThemeToggle) komen via named slots.
</script>

<template>
  <header class="app-navbar">
    <div class="app-navbar__logo">
      <slot name="logo" />
    </div>
    <div class="app-navbar__end">
      <nav class="app-navbar__nav" aria-label="Hoofdnavigatie">
        <slot />
      </nav>
      <div class="app-navbar__actions">
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--layout-navbar-height);
  padding: var(--space-200) var(--space-1200) var(--space-200) var(--layout-inset);
  background-color: var(--color-blauwgrijs);
}

.app-navbar__logo :slotted(*) {
  font-family: var(--font-family);
  font-size: var(--font-size-display-xs);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-display-xs);
  color: var(--color-gray-800);
  text-decoration: none;
}

.app-navbar__end {
  display: flex;
  align-items: center;
  gap: var(--space-1200);
}

.app-navbar__nav {
  display: flex;
  align-items: center;
  gap: var(--space-200);
}

.app-navbar__nav :slotted(a) {
  padding: var(--space-100) var(--space-400);
  font-family: var(--font-family);
  font-size: var(--font-size-text-lg);
  font-weight: var(--font-weight-regular);
  line-height: var(--line-height-text-lg);
  color: var(--color-gray-600);
  text-decoration: none;
}

.app-navbar__nav :slotted(a[aria-current='page']) {
  color: var(--color-gray-700);
}

.app-navbar__actions {
  display: flex;
  align-items: center;
  gap: var(--space-600);
}
</style>
