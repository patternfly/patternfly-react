# Felt Button

The React Felt button. Its styles are a 1:1 port of the PatternFly core Felt
button (the `felt-v1` branch, [patternfly/patternfly#8734]): the CSS is compiled
from core's `Button/button.scss` rather than hand-authored here, so the React and
core implementations stay in lockstep.

[patternfly/patternfly#8734]: https://github.com/patternfly/patternfly/pull/8734

## Files

| File                            | Purpose                                   |
| ------------------------------- | ----------------------------------------- |
| `FeltButton.tsx`                | Component and public prop types           |
| `index.ts`                      | Component export                          |
| `__tests__/FeltButton.test.tsx` | Unit tests                                |
| `examples/FeltButton.md`        | Documentation page and example references |
| `examples/*.tsx`                | Live documentation examples               |

Styles live in `packages/react-styles/src/css/components/FeltButton/felt-button.css`
so the `react-styles` class-map generator ships them with the package. That file is a
compiled artifact — re-port it from core rather than hand-editing it.

## Class names

The CSS uses core's unversioned felt prefix:

- Block: `felt-c-button`
- Variants: `felt-c-button--primary`, `--secondary`, `--tertiary`, `--danger`,
  `--warning`, `--ghost`, `--control`, plus the composite feature classes
  (`--stateful`, `--attention`, `--favorite`, `--progress`, `--settings`,
  `--hamburger`, `--docked`, `--no-padding`, `--small`, `--large`, `--inline`,
  `--block`)
- Elements: `felt-c-button__icon`, `__text`, `__progress`, `__count`
- State modifiers: `felt-m-clicked`, `felt-m-aria-disabled`, `felt-m-disabled`,
  `felt-m-in-progress`, `felt-m-read`, `felt-m-unread`, `felt-m-favorited`,
  `felt-m-start`, `felt-m-end`

`packages/react-styles/scripts/generateClassMaps.mjs` was extended to strip the
`felt-` prefix (alongside `pf-`/`pf-v6-`) and to treat `felt-m-*` as modifiers. So
variant classes map to top-level keys (`styles.buttonPrimary`,
`styles.buttonSmall`, …) and state classes map under `styles.modifiers`
(`styles.modifiers.clicked`, `styles.modifiers.ariaDisabled`, …).

## Token contract

Every value resolves from `--felt-*` design tokens through the private
`--_felt-c-button-*` custom properties, with density-aware `var()` fallback chains
(`--felt-density-*` → `--felt-*`). The felt token stylesheet must load before the
component styles. The committed token snapshot (synced from core's
`src/patternfly/base/tokens/`) lives in
`packages/react-docs/patternfly-docs/felt-tokens/`:

```js
import './felt-tokens/global.css'; // primitive, semantic, scheme, density, mode layers
import './felt-tokens/modes/glass.css';
import './felt-tokens/modes/high-contrast.css';
import './felt-tokens/density/compact.css';
import './felt-tokens/density/spacious.css';
```

Modes and densities compose on top of the global tokens via attributes:

```html
<html data-felt-scheme="dark" data-felt-mode="glass" data-felt-density="compact"></html>
```

## Component API

The component wires core's standalone button API:

- `variant`: `primary` (default) | `secondary` | `tertiary` | `danger` | `warning`
  | `ghost` | `control`. `danger` and `warning` also work as variants of their own.
  Icon-only buttons render as a circle by default.
- `status`: `danger` | `warning` (`FeltButtonStatus`), layered onto a variant, e.g.
  `variant={FeltButtonVariant.secondary} status={FeltButtonStatus.danger}` for secondary danger.
- `size`: `default` (medium) | `small` | `large`
- `display`: `default` | `inline` | `block` (`isBlock` is a deprecated alias for block)
- `hasNoPadding`, `isClicked`
- `isDisabled` sets the native `disabled` attribute; `isAriaDisabled` keeps the
  button focusable, applies `felt-m-aria-disabled`, exposes `aria-disabled`, and
  prevents activation events so tooltips still work.
- `icon` + `iconPosition` (`start` | `end`); a non-icon-only icon gets
  `felt-m-start`/`felt-m-end`.

## Building styles

The class map is generated from the CSS source:

```sh
yarn workspace @rh-felt/react-styles generate
```

The component imports `@rh-felt/react-styles/css/components/FeltButton/felt-button`,
so class-map generation is required before type-checking or testing.

## Known gaps

- **CSS ahead of the React API.** The stylesheet carries core's full feature set
  (`--stateful`, `--attention`, `--favorite`, `--progress`, `--settings`,
  `--hamburger`, `--docked`, read/unread/favorited/in-progress states). These need
  dedicated composition (spinner, badge count, hamburger SVG, favorite dual-icon)
  and are not yet exposed as React props.
- Core's own open items carry over: high-contrast border on stateful buttons falls
  back to the legacy `--pf-t--global--border--color--high-contrast` token; text
  `::selection` and progress sizing have no felt tokens yet; the hamburger RTL
  selector still references `pf-v6-m-dir-rtl`; and Button's dark/high-contrast/glass
  rendering hasn't had a design review. See the PR description for details.
