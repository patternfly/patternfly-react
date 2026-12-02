---
id: FeltButton
section: components
cssPrefix: pf-v6-c-felt-button
propComponents: ['FeltButton']
ouia: true
---

import RhUiAddCircleFillIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-add-circle-fill-icon';

Felt Button is the action button for the Felt design system. It is built on the Felt design tokens, so its colors, spacing, typography, radius, and motion follow the active scheme (light/dark), mode (glass/high contrast), and density.

## Examples

### Variants

Use `variant` to set the visual emphasis of the button. The default variant is `primary`.

```ts file="./FeltButtonVariations.tsx"

```

### Sizes and icons

Use `size` to change the button typography and horizontal padding. Pass an icon through `icon` and position it with `iconPosition`.

```ts file="./FeltButtonSizesAndIcons.tsx"

```

### Disabled

Use `isDisabled` to prevent interaction. Provide visible text or an accessible name for icon-only buttons.

```ts file="./FeltButtonDisabled.tsx"

```
