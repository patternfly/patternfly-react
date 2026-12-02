import { forwardRef } from 'react';
import styles from '@rh-felt/react-styles/css/components/FeltButton/felt-button';
import { css } from '@rh-felt/react-styles';
import { useOUIAProps, OUIAProps } from '../../helpers/OUIA/ouia';

export const feltButtonVariants = ['primary', 'secondary', 'tertiary', 'danger'] as const;
export type FeltButtonVariant = (typeof feltButtonVariants)[number];

export const feltButtonSizes = ['sm', 'md', 'lg'] as const;
export type FeltButtonSize = (typeof feltButtonSizes)[number];

export interface FeltButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'ref'>, OUIAProps {
  /** Content rendered inside the button */
  children?: React.ReactNode;
  /** Additional classes added to the button */
  className?: string;
  /** Adds button variant styles */
  variant?: FeltButtonVariant;
  /** Sets the size of the button */
  size?: FeltButtonSize;
  /** Adds block styling to the button */
  isBlock?: boolean;
  /** Disables the button */
  isDisabled?: boolean;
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
  size = 'md',
  isBlock = false,
  isDisabled = false,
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
  const isIconAtEnd = iconPosition === 'end';
  const iconContent = icon ? <span className={styles.feltButtonIcon}>{icon}</span> : null;

  return (
    <button
      {...props}
      {...ouiaProps}
      className={css(
        styles.feltButton,
        styles.modifiers[variant],
        styles.modifiers[size],
        isBlock && styles.modifiers.block,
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
          {children && <span className={styles.feltButtonText}>{children}</span>}
        </>
      )}
    </button>
  );
};

export const FeltButton = forwardRef<HTMLButtonElement, FeltButtonProps>((props, ref) => (
  <FeltButtonBase innerRef={ref} {...props} />
));

FeltButton.displayName = 'FeltButton';
