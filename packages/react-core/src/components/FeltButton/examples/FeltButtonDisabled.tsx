import { FeltButton, Flex } from '@rh-felt/react-core';

export const FeltButtonDisabled: React.FunctionComponent = () => (
  <Flex columnGap={{ default: 'columnGapSm' }}>
    <FeltButton isDisabled>Primary</FeltButton>
    <FeltButton variant="secondary" isDisabled>
      Secondary
    </FeltButton>
    <FeltButton variant="tertiary" isDisabled>
      Tertiary
    </FeltButton>
  </Flex>
);
