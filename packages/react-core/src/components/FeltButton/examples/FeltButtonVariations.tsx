import { FeltButton, Flex } from '@rh-felt/react-core';
import RhUiAddCircleFillIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-add-circle-fill-icon';

export const FeltButtonVariations: React.FunctionComponent = () => (
  <Flex alignItems={{ default: 'alignItemsCenter' }} columnGap={{ default: 'columnGapSm' }}>
    <FeltButton variant="primary">Primary</FeltButton>
    <FeltButton variant="secondary">Secondary</FeltButton>
    <FeltButton variant="tertiary">Tertiary</FeltButton>
    <FeltButton variant="ghost">Ghost</FeltButton>
    <FeltButton variant="control">Control</FeltButton>
    <FeltButton variant="ghost" aria-label="Add" icon={<RhUiAddCircleFillIcon />} />
  </Flex>
);
