import { forwardRef } from 'react';
import { css } from '@rh-felt/react-styles';
import styles from '@rh-felt/react-styles/css/components/Tabs/tabs';
import { FeltButton, FeltButtonVariant } from '../FeltButton';
import { getOUIAProps, OUIAProps } from '../../helpers';

export interface TabActionProps extends Omit<React.HTMLProps<HTMLButtonElement>, 'ref' | 'type' | 'size'>, OUIAProps {
  /** Content rendered in the tab action */
  children?: React.ReactNode;
  /** Additional classes added to the tab action span */
  className?: string;
  /** Click callback for tab action button */
  onClick?: (event: React.MouseEvent<HTMLElement, MouseEvent>) => void;
  /** Flag indicating if the tab action is disabled */
  isDisabled?: boolean;
  /** Accessible label for the tab action */
  'aria-label'?: string;
  /** @hide Callback for the section ref */
  innerRef?: React.Ref<any>;
}

const TabActionBase: React.FunctionComponent<TabActionProps> = ({
  children,
  className,
  onClick,
  isDisabled,
  'aria-label': ariaLabel = 'Tab action',
  innerRef,

  ouiaId,
  ouiaSafe,
  ...props
}: TabActionProps) => (
  <span className={css(styles.tabsItemAction, className)}>
    <FeltButton
      ref={innerRef}
      type="button"
      variant={FeltButtonVariant.ghost}
      aria-label={ariaLabel}
      onClick={onClick}
      isDisabled={isDisabled}
      icon={<span className={css(styles.tabsItemActionIcon)}>{children}</span>}
      {...getOUIAProps(TabAction.displayName, ouiaId, ouiaSafe)}
      {...props}
    />
  </span>
);

export const TabAction = forwardRef((props: TabActionProps, ref: React.Ref<HTMLElement>) => (
  <TabActionBase {...props} innerRef={ref} />
));

TabAction.displayName = 'TabAction';
