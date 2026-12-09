<script setup lang="ts">
// Nieuwsbriefblok: titel, beschrijving en knoptekst komen via named slots.
import { ref } from 'vue'

withDefaults(defineProps<{ placeholder?: string; inputLabel?: string }>(), {
  placeholder: '',
  inputLabel: 'E-mailadres',
})

const emit = defineEmits<{ subscribe: [email: string] }>()

const email = ref('')

function onSubmit() {
  emit('subscribe', email.value)
}
</script>

<template>
  <section class="newsletter">
    <div class="newsletter__content">
      <div class="newsletter__text">
        <h2 class="newsletter__title"><slot name="title" /></h2>
        <p class="newsletter__description"><slot name="description" /></p>
      </div>
      <form class="newsletter__form" @submit.prevent="onSubmit">
        <label class="visually-hidden" for="newsletter-email">{{ inputLabel }}</label>
        <input
          id="newsletter-email"
          v-model="email"
          class="newsletter__input"
          type="email"
          autocomplete="email"
          required
          :placeholder="placeholder"
        />
        <button class="newsletter__button" type="submit"><slot name="button" /></button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.newsletter {
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--layout-newsletter-height);
  background-color: var(--color-blauwgrijs);
}

.newsletter__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-600);
  width: var(--layout-newsletter-width);
}

.newsletter__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-300);
  text-align: center;
}

.newsletter__title {
  font-family: var(--font-family);
  font-size: var(--font-size-intro);
  font-weight: var(--font-weight-bold);
  line-height: normal;
  letter-spacing: var(--letter-spacing-newsletter);
  font-variant-numeric: lining-nums tabular-nums;
  white-space: nowrap;
  color: var(--color-text-default);
}

.newsletter__description {
  font-family: var(--font-family);
  font-size: var(--font-size-text-xl);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-text-xl);
  color: var(--color-tekst-primair);
}

.newsletter__form {
  position: relative;
  display: flex;
  height: var(--size-input-height);
}

.newsletter__input {
  flex: 1;
  height: 100%;
  padding: 0 calc(var(--layout-newsletter-button-width) + var(--space-400)) 0 var(--space-600);
  border: none;
  border-radius: var(--radius-pill);
  background-color: var(--color-gray-50);
  color: var(--color-tekst-primair);
  font-family: var(--font-family);
  font-size: var(--font-size-body);
}

.newsletter__input::placeholder {
  color: var(--color-placeholder);
}

.newsletter__input:focus-visible,
.newsletter__button:focus-visible {
  outline: var(--stroke-focus) solid var(--color-tekst-primair);
  outline-offset: var(--stroke-feedback);
}

.newsletter__button {
  position: absolute;
  top: 0;
  right: 0;
  width: var(--layout-newsletter-button-width);
  height: 100%;
  border: none;
  border-radius: 0 var(--radius-pill) var(--radius-pill) 0;
  background-color: var(--color-lichtgrijs);
  color: var(--color-tekst-primair);
  font-family: var(--font-family);
  font-size: var(--font-size-text-lg);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-text-lg);
  cursor: pointer;
}
</style>
