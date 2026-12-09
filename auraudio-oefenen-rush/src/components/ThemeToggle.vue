<script setup lang="ts">
// Figma-component "Themaschakelaar": Licht (knop links, zon) en Donker (knop rechts, maan).
import IconMoonFill from './icons/IconMoonFill.vue'
import IconSunFill from './icons/IconSunFill.vue'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <button
    class="theme-toggle"
    :class="{ 'theme-toggle--dark': isDark }"
    type="button"
    role="switch"
    :aria-checked="isDark"
    aria-label="Donkere modus"
    @click="toggleTheme"
  >
    <span class="theme-toggle__knob">
      <IconMoonFill v-if="isDark" />
      <IconSunFill v-else />
    </span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  width: var(--size-toggle-width);
  height: var(--size-toggle-height);
  padding: var(--space-100);
  border: var(--stroke-border) solid
    color-mix(in srgb, var(--color-rand) var(--opacity-toggle-border), transparent);
  border-radius: var(--radius-toggle);
  background-color: var(--color-lichtgrijs);
  cursor: pointer;
}

.theme-toggle:focus-visible {
  outline: var(--stroke-focus) solid var(--color-tekst-primair);
  outline-offset: var(--stroke-feedback);
}

.theme-toggle__knob {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--size-toggle-knob);
  height: var(--size-toggle-knob);
  border-radius: var(--radius-toggle-knob);
  background-color: var(--color-tekst-primair);
  color: var(--color-achtergrond);
  transition: transform var(--duration-fast) ease-out;
}

/* Knop schuift naar rechts: breedte - knop - 2x padding - 2x rand. */
.theme-toggle--dark .theme-toggle__knob {
  transform: translateX(
    calc(
      var(--size-toggle-width) - var(--size-toggle-knob) - 2 * var(--space-100) - 2 *
        var(--stroke-border)
    )
  );
}

@media (prefers-reduced-motion: reduce) {
  .theme-toggle__knob {
    transition: none;
  }
}
</style>
