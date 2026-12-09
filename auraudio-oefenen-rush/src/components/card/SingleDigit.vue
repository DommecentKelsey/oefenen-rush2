<script setup lang="ts">
import { ref } from 'vue'

export type DigitStatus = 'default' | 'error' | 'success'

const props = withDefaults(
  defineProps<{
    modelValue: string
    index: number
    total: number
    status?: DigitStatus
    disabled?: boolean
  }>(),
  { status: 'default', disabled: false },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  backspace: []
  paste: [text: string]
}>()

const input = ref<HTMLInputElement | null>(null)

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  // Alleen het laatst getypte cijfer houden; letters verdwijnen meteen uit het vakje.
  const digit = target.value.replace(/\D/g, '').slice(-1)
  target.value = digit
  emit('update:modelValue', digit)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Backspace' && props.modelValue === '') {
    event.preventDefault()
    emit('backspace')
  }
}

function onPaste(event: ClipboardEvent) {
  emit('paste', event.clipboardData?.getData('text') ?? '')
}

function onFocus(event: FocusEvent) {
  // Selecteren zodat een nieuw cijfer het oude vervangt (maxlength is 1).
  ;(event.target as HTMLInputElement).select()
}

defineExpose({ focus: () => input.value?.focus() })
</script>

<template>
  <input
    ref="input"
    class="single-digit"
    :class="`single-digit--${status}`"
    type="text"
    inputmode="numeric"
    pattern="[0-9]*"
    maxlength="1"
    :autocomplete="index === 0 ? 'one-time-code' : 'off'"
    :aria-label="`Cijfer ${index + 1} van ${total}`"
    :aria-invalid="status === 'error' ? 'true' : undefined"
    :value="modelValue"
    :disabled="disabled"
    @input="onInput"
    @keydown="onKeydown"
    @paste.prevent="onPaste"
    @focus="onFocus"
  />
</template>

<style scoped>
.single-digit {
  width: var(--size-digit-width);
  height: var(--size-digit-height);
  padding: 0;
  border: var(--stroke-border) solid var(--color-rand);
  border-radius: var(--radius-digit);
  background-color: var(--color-lichtgrijs);
  color: var(--color-tekst-primair);
  font-family: var(--font-family);
  font-size: var(--font-size-digit);
  font-weight: var(--font-weight-semibold);
  text-align: center;
  caret-color: var(--color-tekst-primair);
}

.single-digit:focus-visible {
  outline: var(--stroke-focus) solid var(--color-blauwgrijs);
  outline-offset: var(--stroke-feedback);
}

.single-digit--error {
  border: var(--stroke-feedback) solid var(--color-feedback-fout);
}

.single-digit--success {
  border: var(--stroke-feedback) solid var(--color-feedback-succes);
}

.single-digit:disabled {
  cursor: not-allowed;
}
</style>
