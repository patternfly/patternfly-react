import { forwardRef } from 'react';
import styles from '@rh-felt/react-styles/css/components/FeltButton/felt-button';
import { css } from '@rh-felt/react-styles';
import { useOUIAProps, OUIAProps } from '../../helpers/OUIA/ouia';

export const feltButtonVariants = [
  'primary',
  'secondary',
  'tertiary',
  'danger',
  'warning',
  'ghost',
  'control'
] as const;
export type FeltButtonVariant = (typeof feltButtonVariants)[number];

export const feltButtonSizes = ['default', 'small', 'large'] as const;
export type FeltButtonSize = (typeof feltButtonSizes)[number];

export enum FeltButtonDisplay {
  default = 'default',
  inline = 'inline',
  block = 'block'
}

/** Maps each variant to its felt-c-button--* class. */
const variantClasses: Record<FeltButtonVariant, string> = {
  primary: styles.buttonPrimary,
  secondary: styles.buttonSecondary,
  tertiary: styles.buttonTertiary,
  danger: styles.buttonDanger,
  warning: styles.buttonWarning,
  ghost: styles.buttonGhost,
  control: styles.buttonControl
};

/** Maps each non-default size to its felt-c-button--* class. */
const sizeClasses: Record<FeltButtonSize, string | null> = {
  default: null,
  small: styles.buttonSmall,
  large: styles.buttonLarge
};

export interface FeltButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'ref'>, OUIAProps {
  /** Content rendered inside the button */
  children?: React.ReactNode;
  /** Additional classes added to the button */
  className?: string;
  /**
   * Adds button variant styles. `danger` and `warning` are variants of their own,
   * not a status layered onto another variant.
   */
  variant?: FeltButtonVariant;
  /** Sets the size of the button. `default` is the medium size. */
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
  /** Removes the button padding. */
  isNoPadding?: boolean;
  /** Disables the button */
  isDisabled?: boolean;
  /**
   * Adds disabled styling while keeping the button focusable and exposing
   * `aria-disabled`, so tooltips and other focus-triggered content still work.
   */
  isAriaDisabled?: boolean;
  /** Forces the pressed (clicked) styling. */
  isClicked?: boolean;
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
  size = 'default',
  display = FeltButtonDisplay.default,
  isBlock = false,
  isNoPadding = false,
  isDisabled = false,
  isAriaDisabled = false,
  isClicked = false,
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

  const ouiaProps = useOUIAProps(FeltButton.displayName, ouiaId, ouiaSafe, variant);
  const isBlockDisplay = isBlock || display === FeltButtonDisplay.block;
  const isInlineDisplay = display === FeltButtonDisplay.inline;
  const isIconAtEnd = iconPosition === 'end';
  const isIconOnly = Boolean(icon) && !children;
  const preventedEvents = isAriaDisabled
    ? {
        onClick: (event: React.MouseEvent<HTMLButtonElement>) => event.preventDefault(),
        onKeyPress: (event: React.KeyboardEvent<HTMLButtonElement>) => event.preventDefault()
      }
    : {};
  const iconContent = icon ? (
    <span
      className={css(styles.buttonIcon, !isIconOnly && (isIconAtEnd ? styles.modifiers.end : styles.modifiers.start))}
    >
      {icon}
    </span>
  ) : null;

  return (
    <button
      {...props}
      {...ouiaProps}
      {...preventedEvents}
      {...(isAriaDisabled && { 'aria-disabled': true })}
      className={css(
        styles.button,
        variantClasses[variant],
        sizeClasses[size],
        isInlineDisplay && styles.buttonInline,
        isBlockDisplay && styles.buttonBlock,
        isNoPadding && styles.buttonNoPadding,
        isClicked && styles.modifiers.clicked,
        isAriaDisabled && styles.modifiers.ariaDisabled,
        className
      )}
      disabled={isDisabled}
      ref={innerRef}
      type={type}
    >
      {isIconAtEnd ? (
        <>
          {children && <span className={styles.buttonText}>{children}</span>}
          {iconContent}
        </>
      ) : (
        <>
          {iconContent}
          {children && <span className={styles.buttonText}>{children}</span>}
        </>
      )}
    </button>
  );
};

export const FeltButton = forwardRef<HTMLButtonElement, FeltButtonProps>((props, ref) => (
  <FeltButtonBase innerRef={ref} {...props} />
));

FeltButton.displayName = 'FeltButton';
