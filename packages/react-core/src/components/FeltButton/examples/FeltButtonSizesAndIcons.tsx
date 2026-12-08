import { FeltButton, Flex } from '@rh-felt/react-core';
import RhUiAddCircleFillIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-add-circle-fill-icon';

export const FeltButtonSizesAndIcons: React.FunctionComponent = () => (
  <Flex alignItems={{ default: 'alignItemsCenter' }} columnGap={{ default: 'columnGapSm' }}>
    <FeltButton size="sm">Small</FeltButton>
    <FeltButton size="md">Medium</FeltButton>
    <FeltButton icon={<RhUiAddCircleFillIcon />}>With icon</FeltButton>
    <FeltButton icon={<RhUiAddCircleFillIcon />} iconPosition="end">
      Icon at end
    </FeltButton>
  </Flex>
);
