import { forwardRef } from 'react';
import styles from '@rh-felt/react-styles/css/components/FeltButton/felt-button';
import { css } from '@rh-felt/react-styles';
import { useOUIAProps, OUIAProps } from '../../helpers/OUIA/ouia';

export const feltButtonVariants = ['primary', 'secondary', 'tertiary', 'plain'] as const;
export type FeltButtonVariant = (typeof feltButtonVariants)[number];

export enum FeltButtonStatus {
  danger = 'danger',
  warning = 'warning'
}

export const feltButtonSizes = ['sm', 'md'] as const;
export type FeltButtonSize = (typeof feltButtonSizes)[number];

export enum FeltButtonDisplay {
  default = 'default',
  inline = 'inline',
  block = 'block'
}

export interface FeltButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'ref'>, OUIAProps {
  /** Content rendered inside the button */
  children?: React.ReactNode;
  /** Additional classes added to the button */
  className?: string;
  /** Adds button variant styles */
  variant?: FeltButtonVariant;
  /** Adds semantic status colors on top of the button variant. */
  status?: FeltButtonStatus;
  /** Sets the size of the button */
  size?: FeltButtonSize;
  /**
   * Sets the button display. `default` uses the standard inline-flex button display,
   * `inline` flows with surrounding text, and `block` fills the container.
   */
  display?: FeltButtonDisplay;
  /**
   * Adds block styling to the button.
   * @deprecated Use `display={FeltButtonDisplay.block}` instead.
   */
  isBlock?: boolean;
  /** Disables the button */
  isDisabled?: boolean;
  /**
   * Adds disabled styling while keeping the button focusable and exposing
   * `aria-disabled`, so tooltips and other focus-triggered content still work.
   */
  isAriaDisabled?: boolean;
  /** Icon rendered inside the button */
  icon?: React.ReactNode;
  /** Sets the position of the icon relative to the button text */
  iconPosition?: 'start' | 'end';
  /** @hide Forwarded ref */
  innerRef?: React.Ref<HTMLButtonElement>;
}

const FeltButtonBase: React.FunctionComponent<FeltButtonProps> = ({
  children = null,
  className,
  variant = 'primary',
  status,
  size = 'md',
  display = FeltButtonDisplay.default,
  isBlock = false,
  isDisabled = false,
  isAriaDisabled = false,
  icon = null,
  iconPosition = 'start',
  type = 'button',
  innerRef,
  ouiaId,
  ouiaSafe = true,
  ...props
}: FeltButtonProps) => {
  if (!children && !props['aria-label'] && !props['aria-labelledby']) {
    // eslint-disable-next-line no-console
    console.error(
      'FeltButton: you must provide either visible text content or an accessible name via the aria-label or aria-labelledby properties.'
    );
  }

  const ouiaProps = useOUIAProps(FeltButton.displayName, ouiaId, ouiaSafe, status ? `${variant}-${status}` : variant);
  const isBlockDisplay = isBlock || display === FeltButtonDisplay.block;
  const isIconAtEnd = iconPosition === 'end';
  const preventedEvents = isAriaDisabled
    ? {
        onClick: (event: React.MouseEvent<HTMLButtonElement>) => event.preventDefault(),
        onKeyPress: (event: React.KeyboardEvent<HTMLButtonElement>) => event.preventDefault()
      }
    : {};
  const iconContent = icon ? <span className={styles.feltButtonIcon}>{icon}</span> : null;

  return (
    <button
      {...props}
      {...ouiaProps}
      {...preventedEvents}
      {...(isAriaDisabled && { 'aria-disabled': true })}
      className={css(
        styles.feltButton,
        styles.modifiers[variant],
        status && styles.modifiers[status],
        styles.modifiers[size],
        isBlockDisplay && styles.modifiers.block,
        isAriaDisabled && styles.modifiers.ariaDisabled,
        className
      )}
      disabled={isDisabled}
      ref={innerRef}
      type={type}
    >
      {isIconAtEnd ? (
        <>
          {children && <span className={styles.feltButtonText}>{children}</span>}
          {iconContent}
        </>
      ) : (
        <>
          {iconContent}
          {children && <span className="pf-v6-c-felt-button__text">{children}</span>}
        </>
      )}
    </button>
  );
};

export const FeltButton = forwardRef<HTMLButtonElement, FeltButtonProps>((props, ref) => (
  <FeltButtonBase innerRef={ref} {...props} />
));

FeltButton.displayName = 'FeltButton';
