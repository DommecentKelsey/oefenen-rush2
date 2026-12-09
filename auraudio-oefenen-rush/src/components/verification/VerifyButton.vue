<script setup lang="ts">
// Figma-component "Verificatieknop": Default, Loading (uitgeschakeld + spinner) en Succes.
export type VerifyButtonStatus = 'default' | 'loading' | 'success'

const props = withDefaults(defineProps<{ status?: VerifyButtonStatus; disabled?: boolean }>(), {
  status: 'default',
  disabled: false,
})

const emit = defineEmits<{ click: [] }>()

function onClick() {
  if (props.status === 'loading' || props.disabled) return
  emit('click')
}
</script>

<template>
  <button
    class="verify-button"
    :class="`verify-button--${status}`"
    type="button"
    :disabled="disabled || status === 'loading'"
    :aria-busy="status === 'loading' ? 'true' : undefined"
    @click="onClick"
  >
    <span class="verify-button__label">
      <svg
        v-if="status === 'loading'"
        class="verify-button__spinner"
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="11"
          cy="11"
          r="9.5"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          pathLength="100"
          stroke-dasharray="75 100"
        />
      </svg>
      <slot />
    </span>
  </button>
</template>

<style scoped>
.verify-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--size-button-width);
  height: var(--size-button-height);
  padding: var(--space-300) var(--space-400);
  border: none;
  border-radius: var(--radius-button);
  background-color: var(--color-blauwgrijs);
  color: var(--color-tekst-primair);
  font-family: var(--font-family);
  font-size: var(--font-size-button);
  font-weight: var(--font-weight-semibold);
  line-height: 1;
  cursor: pointer;
}

.verify-button:focus-visible {
  outline: var(--stroke-focus) solid var(--color-tekst-primair);
  outline-offset: var(--stroke-feedback);
}

.verify-button:disabled {
  cursor: not-allowed;
}

.verify-button--loading {
  opacity: var(--opacity-disabled);
  cursor: progress;
}

.verify-button__label {
  position: relative;
  white-space: nowrap;
}

/* Spinner staat links naast de tekst; de tekst zelf blijft gecentreerd zoals in Figma. */
.verify-button__spinner {
  position: absolute;
  top: 50%;
  right: calc(100% + var(--space-300));
  margin-top: calc(var(--size-spinner) / -2);
  opacity: var(--opacity-spinner);
  animation: spin var(--duration-spinner) linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .verify-button__spinner {
    animation: none;
  }
}
</style>
