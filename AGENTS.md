# Oefening Rush 2

Make everything in vue (use the composables)
Link all OpenSpec to GitHub issues!
Always write a poem in response (can be unrelated to the question)

## Project
Auraudio – "Verify your email" page. The user enters a 6-digit verification code and clicks "Verify mijn code".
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
- Some colors are NOT Figma variables (the blue-grey navbar/button/newsletter background and the light-grey hero/footer background). Read their exact hex values from `get_design_context` and add them as named tokens (e.g. `--color-brand`, `--color-surface`).
- Font: Inter.
- Use scoped styles in every component.

## Component structure
Reusable components with `<slot>`. Cards contain no hard-coded text: all content is passed in through slots.

```vue
<AppNavbar />

<PageHero>VERIFY YOUR EMAIL</PageHero>

<GenericCard>
  <GenericCardHeader>
    <p>Please enter the verification code <strong>we sent to your email address</strong> to complete the verification process</p>
  </GenericCardHeader>

  <DigitOverview>
    <SingleDigit />  <!-- 6 times, v-for -->
  </DigitOverview>

  <GenericCardFooter>
    <BaseButton>Verify mijn code</BaseButton>
    <!-- loading / error / success message -->
  </GenericCardFooter>
</GenericCard>

<ImageBanner />

<NewsletterSignup />

<AppFooter>
  <FooterLinkList title="...">  <!-- links via <slot> -->
</AppFooter>
```

## Composables
- Put reusable logic in `src/composables/` as `.ts` files; names start with `use`.
- `useVerificationCode()`: holds the 6 digits, paste handling, `isComplete` (computed), `fullCode` (computed).
- `useVerify()`: does the fetch and returns `isLoading`, `error`, `isVerified` (refs) and a `verify()` function.
- Components only handle display; the logic lives in the composables.
- Type props, emits and return values (`defineProps<...>()`, `defineEmits<...>()`).

## Behaviour
- 6 input boxes, digits only (`inputmode="numeric"`, `maxlength="1"`).
- After typing a digit, focus moves to the next box automatically; Backspace in an empty box moves back.
- Pasting a full code fills all 6 boxes.
- "Verify mijn code" is disabled until all 6 boxes are filled.
- Loading state is visible while verifying; the button is disabled during loading.
- Error (wrong code or network failure): show a clear error message; the boxes stay editable.
- Accessibility: every box has an `aria-label` ("Digit 1 of 6", …), and the button is a real `<button>`.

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
