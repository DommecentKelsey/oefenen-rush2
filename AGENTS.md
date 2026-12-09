# Oefening Rush 2

Make everything in vue (use the composables)
Link all OpenSpec to GitHub issues!
Always write a poem in response (can be unrelated to the question)

## Project
Auraudio – e-mail verification page (Figma frame "3. e-mailverificatie – default"). The user enters a 6-digit verification code and clicks "Verifieer mijn code".
All UI text is in Dutch, exactly as in Figma.
The Vue app lives in the subfolder `auraudio-oefenen-rush/`. Run all npm commands there.

## Stack
- Vue 3 + Vite + TypeScript
- `<script setup lang="ts">` + Composition API, only `.vue` files for components
- No React, no JSX, no Tailwind, no Options API, no direct DOM manipulation (`document.querySelector`, `innerHTML`)
- No extra libraries without asking first (exception: the icon package from the starter project)

## Commands (inside `auraudio-oefenen-rush/`)
- `npm install`: install dependencies
- `npm run dev`: start the dev server
- `npm run build`: type-check + production build (must succeed before every commit)
- `npm run lint`: oxlint + eslint
- `npm run format`: prettier

## Figma
- File: https://www.figma.com/design/UlSuxnLRiSaRsZDtVU7FLI/oefenen-framework?node-id=1-925
- Frame: `1:925`
- Always read colors, fonts, spacing and radius from Figma via the Figma MCP (`get_design_context`, `get_variable_defs`). Never guess.
- The Figma MCP returns React + Tailwind as reference code. Always convert it to Vue with scoped CSS and the tokens from `variables.css`.
- To check your work: fetch a screenshot of the Figma frame with `get_screenshot` and compare it with the app.

## Design tokens
- Put all Figma variables as CSS custom properties in `src/assets/variables.css`. Components use only these tokens: no loose hex or px values.
- Brand colors are Figma variables: `blauwgrijs` #bac8d8 (navbar, button, newsletter, bottom bar), `lichtgrijs` #ebeff4 (hero, digit boxes, footer, newsletter button), `tekst/primair` #000000, `achtergrond` #ffffff, `rand` #000000. Use them as `--color-blauwgrijs`, `--color-lichtgrijs`, `--color-tekst-primair`, `--color-achtergrond`, `--color-rand`.
- Font: Inter.
- Use scoped styles in every component.

## Component structure
Reusable components with `<slot>`. Cards contain no hard-coded text: all content is passed in through slots.

```vue
<AppNavbar>
  <!-- logo "Auraudio", links Home / Products / Contact,
       icons person-fill / heart / cart3, <ThemeToggle /> -->
</AppNavbar>

<PageHero>VERIFIEER JE E-MAIL</PageHero>

<GenericCard>
  <GenericCardHeader>
    <p>Vul de verificatiecode in die we naar je e-mailadres hebben gestuurd om de verificatie af te ronden.</p>
  </GenericCardHeader>

  <DigitOverview>
    <SingleDigit />  <!-- 6 times, v-for -->
  </DigitOverview>

  <GenericCardFooter>
    <VerifyButton>Verifieer mijn code</VerifyButton>
    <p>Geen code ontvangen? <button type="button">Code opnieuw versturen</button></p>
    <!-- error / success message -->
  </GenericCardFooter>
</GenericCard>

<ImageBanner />  <!-- photo with 20% black overlay -->

<NewsletterSignup>
  <!-- "Focus by day. Flow by night." / "Schrijf je nu in voor onze nieuwsbrief!"
       email field + "inschrijven" button -->
</NewsletterSignup>

<AppFooter>
  <FooterLinkList title="Navigatie">  <!-- Homepage, Products, Account, Contact, Winkelmandje, Verlanglijstje -->
  <FooterLinkList title="Hulp">       <!-- Klantenservices, Help Chatbot, FAQ, Order status, Over ons -->
  <FooterLinkList title="Contact">    <!-- Tel: +320 000 000, Mail: info@auraudio.com -->
  <!-- bottom bar: instagram, facebook, linkedin icons -->
</AppFooter>
```

## Composables
- Put reusable logic in `src/composables/` as `.ts` files; names start with `use`.
- `useVerificationCode()`: holds the 6 digits, paste handling, `isComplete` (computed), `fullCode` (computed).
- `useVerify()`: does the fetch and returns `isLoading`, `error`, `isVerified` (refs), a `verify()` and a `resendCode()` function.
- `useTheme()`: holds the current theme (light/dark) and a `toggleTheme()` function.
- Components only handle display; the logic lives in the composables.
- Type props, emits and return values (`defineProps<...>()`, `defineEmits<...>()`).

## Behaviour
- 6 input boxes, digits only (`inputmode="numeric"`, `maxlength="1"`).
- After typing a digit, focus moves to the next box automatically; Backspace in an empty box moves back.
- Pasting a full code fills all 6 boxes.
- "Verifieer mijn code" is disabled until all 6 boxes are filled.
- `VerifyButton` has the states from the Figma component "Verificatieknop":
  - **Default**: enter the code and verify.
  - **Loading**: while the code is being checked: disabled + spinner.
  - **Succes**: after successful verification, leads to the account.
  - With a wrong code the button goes back to **Default** and an error message is shown; the boxes stay editable.
- Network failure: show a clear error message (not in Figma, must be in the specs).
- "Code opnieuw versturen" requests a new code, clears the boxes and puts focus on the first box.
- `ThemeToggle` switches between light (knob left, sun) and dark (knob right, moon) mode.
- Accessibility: every box has an `aria-label` ("Cijfer 1 van 6", …), buttons are real `<button>` elements, the theme toggle has an `aria-label`.

## OpenSpec + GitHub
- Follow the specs in `openspec/`. Do not deviate from them without asking.
- Every OpenSpec change gets its own GitHub issue (`gh issue create`). Put the issue number in `proposal.md`.
- Every spec contains requirements with scenarios, including at least loading and error.
- Work on a separate branch per change (e.g. `add-verify-code`).
- Small, clear commits that reference the issue (e.g. `Add SingleDigit component #3`).
- When done: `/opsx:archive`, then close the issue.

## Rules
- Ask before adding libraries.
- No inline styles.
- Run `npm run build` and `npm run lint` before every commit.
