import { FeltButton, Flex } from '@rh-felt/react-core';

export const FeltButtonVariations: React.FunctionComponent = () => (
  <Flex columnGap={{ default: 'columnGapSm' }}>
    <FeltButton variant="primary">Primary</FeltButton>
    <FeltButton variant="secondary">Secondary</FeltButton>
    <FeltButton variant="tertiary">Tertiary</FeltButton>
    <FeltButton variant="danger">Danger</FeltButton>
  </Flex>
);
