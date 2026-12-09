import { ref } from 'vue'

export const MESSAGES = {
  invalidCode: 'Deze code is ongeldig of verlopen. Controleer de code of vraag een nieuwe aan.',
  network: 'Er ging iets mis met de verbinding. Controleer je internet en probeer het opnieuw.',
  resendFailed: 'We konden geen nieuwe code versturen. Probeer het zo meteen opnieuw.',
  verified: '✓ Je e-mailadres is geverifieerd!',
} as const

interface ErrorResponse {
  message?: string
}

/**
 * Praat met de verificatie-API en houdt de status bij:
 * Default (niets aan de hand), Loading (isLoading), Error (error) en Succes (isVerified).
 */
export function useVerify() {
  const isLoading = ref(false)
  const isResending = ref(false)
  const error = ref<string | null>(null)
  const isVerified = ref(false)

  async function verify(code: string): Promise<boolean> {
    if (isLoading.value || isVerified.value) return isVerified.value

    isLoading.value = true
    error.value = null

    try {
      const response = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })

      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as ErrorResponse
        error.value =
          response.status === 400 ? MESSAGES.invalidCode : (body.message ?? MESSAGES.network)
        return false
      }

      isVerified.value = true
      return true
    } catch {
      error.value = MESSAGES.network
      return false
    } finally {
      isLoading.value = false
    }
  }

  async function resendCode(): Promise<boolean> {
    if (isResending.value) return false

    isResending.value = true
    error.value = null

    try {
      const response = await fetch('/api/resend-code', { method: 'POST' })
      if (!response.ok) {
        error.value = MESSAGES.resendFailed
        return false
      }
      return true
    } catch {
      error.value = MESSAGES.network
      return false
    } finally {
      isResending.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  return { isLoading, isResending, error, isVerified, verify, resendCode, clearError }
}
