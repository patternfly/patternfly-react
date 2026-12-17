---
id: FeltButton
section: components
cssPrefix: felt-c-button
propComponents: ['FeltButton']
ouia: true
---

import RhUiAddCircleFillIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-add-circle-fill-icon';

Felt Button is the action button for the Felt design system. It is built on the Felt design tokens, so its colors, spacing, typography, radius, and motion follow the active scheme (light/dark), mode (glass/high contrast), and density.

## Examples

### Variants

Use `variant` to set the visual emphasis of the button. Available variants are `primary`, `secondary`, `tertiary`, `ghost`, and `control`; the default is `primary`. An icon-only button renders as a circle by default.

```ts file="./FeltButtonVariations.tsx"

```

### Danger and warning

Use the `danger` and `warning` variants to communicate a destructive or cautionary action. These are variants of their own rather than a status layered onto another variant.

```ts file="./FeltButtonStatuses.tsx"

```

### Sizes and icons

Use `size` to change the button spacing and typography. Available sizes are `small`, `default` (medium), and `large`. Pass an icon through `icon` and position it with `iconPosition`.

```ts file="./FeltButtonSizesAndIcons.tsx"

```

### Disabled

Use `isDisabled` to prevent interaction. Provide visible text or an accessible name for icon-only buttons.

```ts file="./FeltButtonDisabled.tsx"

```

### Focusable disabled

Use `isAriaDisabled` to disable a button while keeping it focusable, so tooltips and other focus-triggered content remain reachable.

```ts file="./FeltButtonAriaDisabled.tsx"

```

### Block

Use `display={FeltButtonDisplay.block}` to make the button fill the width of its container.

```ts file="./FeltButtonBlock.tsx"

```
