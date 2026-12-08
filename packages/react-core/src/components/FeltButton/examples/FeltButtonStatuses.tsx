import { FeltButton, FeltButtonStatus, Flex } from '@rh-felt/react-core';

export const FeltButtonStatuses: React.FunctionComponent = () => (
  <Flex alignItems={{ default: 'alignItemsCenter' }} columnGap={{ default: 'columnGapSm' }}>
    <FeltButton status={FeltButtonStatus.danger}>Danger</FeltButton>
    <FeltButton status={FeltButtonStatus.warning}>Warning</FeltButton>
  </Flex>
);
