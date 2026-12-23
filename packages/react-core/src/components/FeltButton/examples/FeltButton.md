---
id: FeltButton
section: components
cssPrefix: felt-c-button
propComponents: ['FeltButton']
ouia: true
---

import { useRef } from 'react';
import RhUiAddCircleIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-add-circle-icon';
import RhMicronsCloseIcon from '@rh-felt/react-icons/dist/esm/icons/rh-microns-close-icon';
import RhUiCopyIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-copy-icon';
import RhUiQuestionMarkCircleIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-question-mark-circle-icon';

Felt Button is the action button for the Felt design system. It is built on the Felt design tokens, so its colors, spacing, typography, radius, and motion follow the active scheme (light/dark), mode (glass/high contrast), and density.

## Examples

### Variations

Use `variant` to set the visual emphasis of the button. Available variants are `primary` (the default), `secondary`, `tertiary`, `danger`, `warning`, `ghost`, and `control`. Use `status` (`FeltButtonStatus.danger` or `warning`) to layer status colors onto a variant, such as a secondary danger button. A `ghost` button has no background or border. An icon-only button renders as a circle by default, so it must have an accessible name through `aria-label`. Use `icon` and `iconPosition` (`start` or `end`) to add an icon to a button with text.

```ts file="./FeltButtonVariations.tsx"

```

### Disabled

Use `isDisabled` to prevent interaction. The button is removed from the tab order.

```ts file="./FeltButtonDisabled.tsx"

```

### Aria-disabled

Use `isAriaDisabled` to disable a button while keeping it focusable, so tooltips and other focus-triggered content remain reachable. Activation events are prevented.

```ts file="./FeltButtonAriaDisabled.tsx"

```

### Small buttons

Use `size={FeltButtonSize.small}` for compact buttons.

```ts file="./FeltButtonSmall.tsx"

```

### Large buttons

Use `size={FeltButtonSize.large}` for a larger button. Large is a size only. Call-to-action treatments are not part of the button and will be a separate component.

```ts file="./FeltButtonLarge.tsx"

```

### Inline

Use `display={FeltButtonDisplay.inline}` to flow a button with the text around it. An inline button has no variant class unless you pass `variant`. Inline buttons are always `<button>` elements. Anything that looks like a link should be a link.

```ts file="./FeltButtonInline.tsx"

```

### Block level

Use `display={FeltButtonDisplay.block}` to make the button fill the width of its container.

```ts file="./FeltButtonBlock.tsx"

```

### Types

The `type` prop defaults to `button`. Set `type="submit"` or `type="reset"` for buttons that interact with a form.

```ts file="./FeltButtonForm.tsx"

```

### Ghost with no padding

Use `hasNoPadding` when a ghost or icon button is placed inline with text. Adjacent no-padding buttons should always have spacing between them.

```ts file="./FeltButtonNoPadding.tsx"

```

### Focus and tab order

Buttons forward a `ref` to the underlying `<button>` for programmatic focus. Native attributes such as `tabIndex` and `aria-*` pass through.

```ts file="./FeltButtonFocus.tsx"

```
