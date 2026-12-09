<script setup lang="ts">
import { computed } from 'vue'
import DigitOverview from './components/card/DigitOverview.vue'
import GenericCard from './components/card/GenericCard.vue'
import GenericCardFooter from './components/card/GenericCardFooter.vue'
import GenericCardHeader from './components/card/GenericCardHeader.vue'
import SingleDigit, { type DigitStatus } from './components/card/SingleDigit.vue'
import IconCart3 from './components/icons/IconCart3.vue'
import IconFacebook from './components/icons/IconFacebook.vue'
import IconHeart from './components/icons/IconHeart.vue'
import IconInstagram from './components/icons/IconInstagram.vue'
import IconLinkedin from './components/icons/IconLinkedin.vue'
import IconPersonFill from './components/icons/IconPersonFill.vue'
import AppFooter from './components/layout/AppFooter.vue'
import AppNavbar from './components/layout/AppNavbar.vue'
import FooterLinkList from './components/layout/FooterLinkList.vue'
import ImageBanner from './components/layout/ImageBanner.vue'
import NavIconLinks from './components/layout/NavIconLinks.vue'
import NewsletterSignup from './components/layout/NewsletterSignup.vue'
import PageHero from './components/layout/PageHero.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import StatusMessage from './components/verification/StatusMessage.vue'
import VerifyButton, { type VerifyButtonStatus } from './components/verification/VerifyButton.vue'
import { CODE_LENGTH, useVerificationCode } from './composables/useVerificationCode'
import { MESSAGES, useVerify } from './composables/useVerify'
import { useTheme } from './composables/useTheme'

const { digits, isComplete, fullCode, setInputRef, setDigit, handleBackspace, handlePaste, clear } =
  useVerificationCode()
const { isLoading, isResending, error, isVerified, verify, resendCode, clearError } = useVerify()
const { isDark } = useTheme()

// De 4 states uit Figma: default, loading (3a), error (3b) en succes (3c).
const buttonStatus = computed<VerifyButtonStatus>(() => {
  if (isVerified.value) return 'success'
  if (isLoading.value) return 'loading'
  return 'default'
})

const digitStatus = computed<DigitStatus>(() => {
  if (isVerified.value) return 'success'
  if (error.value === MESSAGES.invalidCode) return 'error'
  return 'default'
})

const digitsLocked = computed(() => isLoading.value || isVerified.value)

function onDigitInput(index: number, value: string) {
  if (error.value) clearError()
  setDigit(index, value)
}

function onDigitPaste(index: number, text: string) {
  if (error.value) clearError()
  handlePaste(index, text)
}

async function onVerifyClick() {
  if (isVerified.value) {
    // Succes: "Verder naar je account". Er is nog geen accountpagina in dit project.
    return
  }
  if (!isComplete.value) return
  await verify(fullCode.value)
}

async function onResendClick() {
  const sent = await resendCode()
  if (sent) clear()
}
</script>

<template>
  <div class="app" :class="{ 'theme-dark': isDark }">
    <AppNavbar>
      <template #logo>
        <a href="#">Auraudio</a>
      </template>

      <a href="#" aria-current="page">Home</a>
      <a href="#">Products</a>
      <a href="#">Contact</a>

      <template #actions>
        <NavIconLinks>
          <a href="#" aria-label="Account"><IconPersonFill /></a>
          <a href="#" aria-label="Verlanglijstje"><IconHeart /></a>
          <a href="#" aria-label="Winkelmandje"><IconCart3 /></a>
        </NavIconLinks>
        <ThemeToggle />
      </template>
    </AppNavbar>

    <main>
      <PageHero>VERIFIEER JE E-MAIL</PageHero>

      <GenericCard>
        <GenericCardHeader>
          <p>
            Vul de verificatiecode in die we naar je e-mailadres hebben gestuurd om de verificatie
            af te ronden.
          </p>
        </GenericCardHeader>

        <DigitOverview>
          <SingleDigit
            v-for="(digit, index) in digits"
            :key="index"
            :ref="(element) => setInputRef(element, index)"
            :model-value="digit"
            :index="index"
            :total="CODE_LENGTH"
            :status="digitStatus"
            :disabled="digitsLocked"
            @update:model-value="(value) => onDigitInput(index, value)"
            @backspace="handleBackspace(index)"
            @paste="(text) => onDigitPaste(index, text)"
          />
        </DigitOverview>

        <GenericCardFooter>
          <StatusMessage
            :visible="Boolean(error) || isVerified"
            :tone="isVerified ? 'success' : 'error'"
          >
            {{ isVerified ? MESSAGES.verified : error }}
          </StatusMessage>

          <VerifyButton
            :status="buttonStatus"
            :disabled="!isVerified && !isComplete"
            @click="onVerifyClick"
          >
            <template v-if="buttonStatus === 'success'">Verder naar je account</template>
            <template v-else-if="buttonStatus === 'loading'">Bezig met verifiëren…</template>
            <template v-else>Verifieer mijn code</template>
          </VerifyButton>

          <p v-if="!isVerified" class="resend" :class="{ 'resend--muted': isLoading }">
            Geen code ontvangen?
            <button
              class="resend__button"
              type="button"
              :disabled="isLoading || isResending"
              @click="onResendClick"
            >
              Code opnieuw versturen
            </button>
          </p>
        </GenericCardFooter>
      </GenericCard>

      <ImageBanner />

      <NewsletterSignup placeholder="Email...">
        <template #title>Focus by day. Flow by night.</template>
        <template #description>Schrijf je nu in voor onze nieuwsbrief!</template>
        <template #button>inschrijven</template>
      </NewsletterSignup>
    </main>

    <AppFooter>
      <template #brand>Auraudio</template>

      <FooterLinkList title="Navigatie">
        <li><a href="#">Homepage</a></li>
        <li><a href="#">Products</a></li>
        <li><a href="#">Account</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">Winkelmandje</a></li>
        <li><a href="#">Verlanglijstje</a></li>
      </FooterLinkList>
      <FooterLinkList title="Hulp">
        <li><a href="#">Klantenservices</a></li>
        <li><a href="#">Help Chatbot</a></li>
        <li><a href="#">FAQ</a></li>
        <li><a href="#">Order status</a></li>
        <li><a href="#">Over ons</a></li>
      </FooterLinkList>
      <FooterLinkList title="Contact">
        <li>Tel: +320 000 000</li>
        <li>Mail: info@auraudio.com</li>
      </FooterLinkList>

      <template #social>
        <a href="#" aria-label="Instagram"><IconInstagram /></a>
        <a href="#" aria-label="Facebook"><IconFacebook /></a>
        <a href="#" aria-label="LinkedIn"><IconLinkedin /></a>
      </template>
    </AppFooter>
  </div>
</template>

<style scoped>
.app {
  min-width: var(--layout-page-width);
  background-color: var(--color-achtergrond);
  color: var(--color-tekst-primair);
  font-family: var(--font-family);
}

.resend {
  margin-top: var(--space-300);
  font-family: var(--font-family);
  font-size: var(--font-size-text-xl);
  font-weight: var(--font-weight-regular);
  color: var(--color-tekst-primair);
}

.resend--muted {
  opacity: var(--opacity-muted);
}

.resend__button {
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font-weight: var(--font-weight-semibold);
  text-decoration: underline;
  cursor: pointer;
}

.resend__button:disabled {
  cursor: not-allowed;
}

.resend__button:focus-visible {
  outline: var(--stroke-focus) solid var(--color-tekst-primair);
  outline-offset: var(--stroke-feedback);
}
</style>
