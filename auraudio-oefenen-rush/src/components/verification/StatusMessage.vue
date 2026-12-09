<script setup lang="ts">
// Live-regio voor de fout- of succesmelding. De ruimte blijft altijd gereserveerd,
// zodat de knop niet verspringt en schermlezers de melding voorlezen.
export type MessageTone = 'error' | 'success'

defineProps<{ tone?: MessageTone; visible: boolean }>()
</script>

<template>
  <div class="status-message" aria-live="polite" aria-atomic="true">
    <p v-if="visible" class="status-message__text" :class="`status-message__text--${tone}`">
      <slot />
    </p>
  </div>
</template>

<style scoped>
.status-message {
  min-height: var(--line-height-text-lg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.status-message__text {
  font-family: var(--font-family);
  font-size: var(--font-size-text-lg);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-text-lg);
  text-align: center;
}

.status-message__text--error {
  color: var(--color-feedback-fout);
}

.status-message__text--success {
  color: var(--color-feedback-succes);
}
</style>
