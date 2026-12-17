import { FeltButton, Flex } from '@rh-felt/react-core';

export const FeltButtonStatuses: React.FunctionComponent = () => (
  <Flex alignItems={{ default: 'alignItemsCenter' }} columnGap={{ default: 'columnGapSm' }}>
    <FeltButton variant="danger">Danger</FeltButton>
    <FeltButton variant="warning">Warning</FeltButton>
  </Flex>
);
