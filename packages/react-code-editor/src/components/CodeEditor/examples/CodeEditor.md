---
id: Code editor
section: components
cssPrefix: pf-v6-c-code-editor
propComponents: ['CodeEditor', 'CodeEditorControl', 'Popover']
---

Note: Code editor lives in its own package at [@patternfly/react-code-editor](https://www.npmjs.com/package/@patternfly/react-code-editor) and has [**required peer deps**](https://github.com/patternfly/patternfly-react/blob/main/packages/react-code-editor/package.json).

import { Fragment, useState } from 'react';
import { CodeEditor, CodeEditorControl, Language } from '@patternfly/react-code-editor';
import { DropzoneErrorCode } from '@patternfly/react-core';
import RhUiSettingsFillIcon from '@patternfly/react-icons/dist/esm/icons/rh-ui-settings-fill-icon';
import HashtagIcon from '@patternfly/react-icons/dist/esm/icons/hashtag-icon';
import MapIcon from '@patternfly/react-icons/dist/esm/icons/map-icon';
import RhUiDarkModeFillIcon from '@patternfly/react-icons/dist/esm/icons/rh-ui-dark-mode-fill-icon';
import RhUiPlayFillIcon from '@patternfly/react-icons/dist/esm/icons/rh-ui-play-fill-icon';
import FontIcon from '@patternfly/react-icons/dist/esm/icons/font-icon';
import AdjustIcon from '@patternfly/react-icons/dist/esm/icons/adjust-icon';

## Examples

### Basic

```ts file="./CodeEditorBasic.tsx"

```

### With sizeToFit height, height will grow/shrink with content

```ts file="./CodeEditorSizeToFit.tsx"

```

### With isFullHeight height, height will match the size of the parent

```ts file="CodeEditorFullHeight.tsx"

```

### With shortcut menu and main header content

These examples below are the shortcuts that we recommend describing in the popover since they are monaco features.

```ts file="./CodeEditorShortcutMainHeader.tsx"

```

### With actions

```ts file="./CodeEditorWithActions.tsx"

```

### With upload error handling

Any [props accepted by `react-dropzone`'s `Dropzone` component](https://react-dropzone.js.org/#!/Dropzone), except `multiple`, can be passed as a `dropzoneProps` object to customize file uploads, such as restricting the size and type of files allowed. Use `dropzoneProps.onDropRejected` to respond to rejected files and `onReadFailed` to respond to files that can't be read. In both cases, the existing code is kept. The following example only accepts JSON files no larger than 1 KB.

```ts file="./CodeEditorUploadErrors.tsx"

```

### With custom control

```ts file="CodeEditorCustomControl.tsx"

```

### With configuration modal

```ts file="CodeEditorConfigurationModal.tsx"

```
