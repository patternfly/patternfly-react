import { FeltButton, Flex, Tooltip } from '@rh-felt/react-core';

export const FeltButtonAriaDisabled: React.FunctionComponent = () => (
  <Flex columnGap={{ default: 'columnGapSm' }}>
    <FeltButton isAriaDisabled>Focusable disabled</FeltButton>
    <Tooltip content="Tooltips work because the button stays focusable">
      <FeltButton isAriaDisabled>Focusable disabled with tooltip</FeltButton>
    </Tooltip>
  </Flex>
);
