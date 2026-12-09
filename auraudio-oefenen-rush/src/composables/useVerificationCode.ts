import { computed, ref, type ComponentPublicInstance } from 'vue'

export const CODE_LENGTH = 6

/** Wat SingleDigit via defineExpose beschikbaar maakt. */
export interface DigitInputHandle {
  focus: () => void
}

/**
 * Houdt de 6 cijfers van de verificatiecode bij, plus de focus tussen de vakjes.
 * Componenten tonen alleen; alle logica zit hier.
 */
export function useVerificationCode(length = CODE_LENGTH) {
  const digits = ref<string[]>(Array.from({ length }, () => ''))
  const inputs = ref<(DigitInputHandle | null)[]>([])

  const isComplete = computed(() => digits.value.every((digit) => /^\d$/.test(digit)))
  const fullCode = computed(() => digits.value.join(''))

  /** Template-ref callback voor de v-for met SingleDigit. */
  function setInputRef(element: Element | ComponentPublicInstance | null, index: number) {
    inputs.value[index] = (element as unknown as DigitInputHandle | null) ?? null
  }

  function focusInput(index: number) {
    const safeIndex = Math.min(Math.max(index, 0), length - 1)
    inputs.value[safeIndex]?.focus()
  }

  /** Zet één cijfer en springt naar het volgende vakje. Alles behalve 0-9 wordt genegeerd. */
  function setDigit(index: number, value: string) {
    const digit = value.replace(/\D/g, '').slice(-1)
    digits.value[index] = digit
    if (digit && index < length - 1) {
      focusInput(index + 1)
    }
  }

  /** Backspace in een leeg vakje: terug naar het vorige vakje en dat leegmaken. */
  function handleBackspace(index: number) {
    if (digits.value[index] === '' && index > 0) {
      digits.value[index - 1] = ''
      focusInput(index - 1)
    }
  }

  /** Plakken: vult de vakjes vanaf het geplakte vakje met de cijfers uit het klembord. */
  function handlePaste(index: number, text: string) {
    const pasted = text.replace(/\D/g, '').slice(0, length - index)
    if (!pasted) return
    pasted.split('').forEach((digit, offset) => {
      digits.value[index + offset] = digit
    })
    focusInput(Math.min(index + pasted.length, length - 1))
  }

  function clear() {
    digits.value = Array.from({ length }, () => '')
    focusInput(0)
  }

  return {
    digits,
    isComplete,
    fullCode,
    setInputRef,
    focusInput,
    setDigit,
    handleBackspace,
    handlePaste,
    clear,
  }
}
