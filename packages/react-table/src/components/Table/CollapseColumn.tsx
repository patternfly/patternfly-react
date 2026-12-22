import { Fragment } from 'react';
import RhMicronsCaretDownIcon from '@rh-felt/react-icons/dist/esm/icons/rh-microns-caret-down-icon';
import { css } from '@rh-felt/react-styles';
import { FeltButton, FeltButtonSize, FeltButtonVariant } from '@rh-felt/react-core/dist/esm/components/FeltButton';
import styles from '@rh-felt/react-styles/css/components/Table/table';

export interface CollapseColumnProps {
  id?: string;
  className?: string;
  children?: React.ReactNode;
  onToggle?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  isOpen?: boolean;
  'aria-label'?: string;
  variant?: 'compact';
}

export const CollapseColumn: React.FunctionComponent<CollapseColumnProps> = ({
  className = '' as string,
  children = null as React.ReactNode,
  isOpen,
  onToggle,
  variant,
  ...props
}: CollapseColumnProps) => (
  <Fragment>
    {isOpen !== undefined && (
      <FeltButton
        className={css(className, isOpen && styles.modifiers.expanded)}
        size={variant === 'compact' ? FeltButtonSize.small : undefined}
        {...props}
        variant={FeltButtonVariant.ghost}
        aria-label={props['aria-label'] || 'Details'}
        onClick={onToggle}
        aria-expanded={isOpen}
        icon={
          <div className={css(styles.tableToggleIcon)}>
            <RhMicronsCaretDownIcon />
          </div>
        }
      />
    )}
    {children}
  </Fragment>
);
CollapseColumn.displayName = 'CollapseColumn';
