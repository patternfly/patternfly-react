# Felt Button scaffold

This folder is a scaffold for the Felt design system button. It is intentionally
small: variant, status, size, display, icon, disabled, and accessibility basics. Extend it
as the Felt component API is defined.

## Files

| File | Purpose |
| --- | --- |
| `FeltButton.tsx` | Component and public prop types |
| `index.ts` | Component export |
| `__tests__/FeltButton.test.tsx` | Unit tests |
| `examples/FeltButton.md` | Documentation page and example references |
| `examples/*.tsx` | Live documentation examples |

Styles live in `packages/react-styles/src/css/components/FeltButton/felt-button.css`
so the existing `react-styles` class-map generator can ship them with the package.

## Token contract

The stylesheet references Felt tokens as CSS custom properties. The tokens must be
loaded before the component styles:

```css
@import '@project-felt/design-tokens/dist/css/global.css';
```

`global.css` establishes the cascade layers and the light/dark scheme. Optional mode
and density files compose on top of it:

```html
<html data-felt-mode="glass" data-felt-density="compact">
```

Token values come from `https://github.com/project-felt/design-tokens`. That package
is not a JavaScript dependency of this repo; the component only consumes the
generated CSS custom properties.

| Component concern | Token |
| --- | --- |
| Radius | `--felt-border-radius-interactive-action` |
| Border width | `--felt-border-width-interactive-default`, `--felt-border-width-interactive-focus-ring` |
| Primary colors | `--felt-color-fill-interactive-brand-*`, `--felt-color-border-interactive-brand-*`, `--felt-color-text-on-interactive` |
| Secondary colors | `--felt-color-fill-interactive-subtle-*`, `--felt-color-border-interactive-subtle-*`, `--felt-color-text-interactive-subtle-*` |
| Danger status colors | `--felt-color-fill-status-danger-default`, `--felt-color-border-status-danger-default` |
| Warning status colors | `--felt-color-fill-status-warning-default`, `--felt-color-border-status-warning-default`, `--felt-color-gray-95` |
| Plain colors (text or icon-only) | `--felt-color-fill-interactive-subtle-*`, `--felt-color-text-interactive-*` |
| Disabled colors | `--felt-color-fill-disabled`, `--felt-color-border-disabled`, `--felt-color-text-disabled` |
| Spacing | `--felt-space-interactive-vertical`, `--felt-space-interactive-horizontal-*`, `--felt-space-gap-text-to-element` |
| Typography | `--felt-font-family-body`, `--felt-font-size-body-*`, `--felt-font-weight-body-medium`, `--felt-font-line-height-body` |
| Icon size | `--felt-icon-size-sm`, `--felt-icon-size-md` |
| Motion | `--felt-motion-duration-fade-short`, `--felt-motion-easing-default` |

## Building styles

The class map is generated from the CSS source. Run:

```sh
yarn workspace @rh-felt/react-styles generate
```

The component imports `@rh-felt/react-styles/css/components/FeltButton/felt-button`,
so class-map generation is required before type-checking or testing this scaffold.

## Naming

The scaffold uses the `pf-v6-c-felt-button` class prefix so the existing class-map
generator groups modifiers under `styles.modifiers` (for example
`styles.modifiers.primary`). If the Felt design system adopts a different prefix,
rename the classes in the stylesheet and the import path together.

## Status

`status={FeltButtonStatus.danger | FeltButtonStatus.warning}` adds semantic status colors
on top of a variant. Status modifiers currently override the variant's color properties;
the variant still controls padding and typography. The `status`/`FeltButtonStatus` names
are tentative.

## Disabled

`isDisabled` sets the native `disabled` attribute. `isAriaDisabled` applies the same visuals
but keeps the button focusable and exposes `aria-disabled`, so tooltips and other
focus-triggered content still work. Activation events are prevented.

## Display

`display={FeltButtonDisplay.block}` makes the button fill its container; `inline` is the
default. `isBlock` is kept as a deprecated alias for the block display.

## Known gaps

- The design-tokens repo exposes no danger hover/pressed **fill**, **border**, or **icon**
  tokens yet, so the danger status keeps its default fill and border on hover and press.
  (`--felt-color-text-status-danger-hover` and `-pressed` do exist, but they are documented
  for destructive text buttons, not for labels sitting on a danger fill.)
- The design-tokens repo exposes no warning hover/pressed fill or border tokens and no
  semantic on-warning text token yet. The warning status keeps its default fill and uses
  the `--felt-color-gray-95` primitive for its label, which stays legible on the light
  warning fills used in both schemes.
- `href`/link and CTA behavior are deliberately out of scope; this is an action button.
- Loading, OUIA id generation beyond the shared helper, and router links can be added
  once the Felt API settles.
