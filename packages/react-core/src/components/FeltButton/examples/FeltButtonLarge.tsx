import {
  FeltButton,
  FeltButtonVariant,
  FeltButtonSize,
  FeltButtonProps,
  FeltButtonStatus,
  Flex,
  FlexItem
} from '@rh-felt/react-core';
import RhUiAddCircleIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-add-circle-icon';
import RhMicronsCloseIcon from '@rh-felt/react-icons/dist/esm/icons/rh-microns-close-icon';
import RhUiCopyIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-copy-icon';

const ButtonList = ({ icon, iconPosition, ...props }: Partial<FeltButtonProps>) => (
  <Flex alignItems={{ default: 'alignItemsCenter' }} columnGap={{ default: 'columnGapSm' }}>
    <FeltButton variant={FeltButtonVariant.primary} icon={icon} iconPosition={iconPosition} {...props}>
      Primary
    </FeltButton>
    <FeltButton variant={FeltButtonVariant.secondary} icon={icon} iconPosition={iconPosition} {...props}>
      Secondary
    </FeltButton>
    <FeltButton
      variant={FeltButtonVariant.secondary}
      status={FeltButtonStatus.danger}
      icon={icon}
      iconPosition={iconPosition}
      {...props}
    >
      Secondary danger
    </FeltButton>
    <FeltButton variant={FeltButtonVariant.tertiary} icon={icon} iconPosition={iconPosition} {...props}>
      Tertiary
    </FeltButton>
    <FeltButton variant={FeltButtonVariant.danger} icon={icon} iconPosition={iconPosition} {...props}>
      Danger
    </FeltButton>
    <FeltButton variant={FeltButtonVariant.warning} icon={icon} iconPosition={iconPosition} {...props}>
      Warning
    </FeltButton>
    <FeltButton
      variant={FeltButtonVariant.ghost}
      aria-label="Remove large example"
      icon={<RhMicronsCloseIcon />}
      {...props}
    />
    <FeltButton variant={FeltButtonVariant.ghost} icon={<RhMicronsCloseIcon />} iconPosition={iconPosition} {...props}>
      Ghost with text
    </FeltButton>
    <FeltButton variant={FeltButtonVariant.control} icon={icon} iconPosition={iconPosition} {...props}>
      Control
    </FeltButton>
    <FeltButton
      variant={FeltButtonVariant.control}
      aria-label="Copy large example input"
      icon={<RhUiCopyIcon />}
      {...props}
    />
  </Flex>
);

export const FeltButtonLarge: React.FunctionComponent = () => (
  <Flex direction={{ default: 'column' }} rowGap={{ default: 'rowGapLg' }}>
    <FlexItem>
      <div>
        <strong>Text</strong>
      </div>
      <ButtonList size={FeltButtonSize.large} />
    </FlexItem>
    <FlexItem>
      <div>
        <strong>Icon</strong>
      </div>
      <ButtonList icon={<RhUiAddCircleIcon />} size={FeltButtonSize.large} />
    </FlexItem>
    <FlexItem>
      <div>
        <strong>Icon end</strong>
      </div>
      <ButtonList icon={<RhUiAddCircleIcon />} iconPosition="end" size={FeltButtonSize.large} />
    </FlexItem>
  </Flex>
);
