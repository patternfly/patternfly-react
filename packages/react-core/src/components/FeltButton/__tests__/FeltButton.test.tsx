import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import styles from '@rh-felt/react-styles/css/components/FeltButton/felt-button';
import { FeltButton, FeltButtonDisplay, FeltButtonStatus, FeltButtonSize, FeltButtonVariant } from '../FeltButton';

const variantClasses: Record<FeltButtonVariant, string> = {
  primary: styles.buttonPrimary,
  secondary: styles.buttonSecondary,
  tertiary: styles.buttonTertiary,
  danger: styles.buttonDanger,
  warning: styles.buttonWarning,
  ghost: styles.buttonGhost,
  control: styles.buttonControl
};

test('renders a primary button by default', () => {
  render(<FeltButton>Save</FeltButton>);

  const button = screen.getByRole('button', { name: 'Save' });
  expect(button).toHaveClass(styles.button);
  expect(button).toHaveClass(styles.buttonPrimary);
  expect(button).toHaveAttribute('type', 'button');
});

Object.values(FeltButtonVariant).forEach((variant) => {
  test(`renders the ${variant} variant class`, () => {
    render(<FeltButton variant={variant}>{variant} button</FeltButton>);

    expect(screen.getByRole('button')).toHaveClass(variantClasses[variant]);
  });
});

test('renders the small size class', () => {
  render(<FeltButton size={FeltButtonSize.small}>Sized button</FeltButton>);

  expect(screen.getByRole('button')).toHaveClass(styles.buttonSmall);
});

test('renders the large size class', () => {
  render(<FeltButton size={FeltButtonSize.large}>Sized button</FeltButton>);

  expect(screen.getByRole('button')).toHaveClass(styles.buttonLarge);
});

test('renders no size class for the default size', () => {
  render(<FeltButton>Default button</FeltButton>);

  const button = screen.getByRole('button');
  expect(button).not.toHaveClass(styles.buttonSmall);
  expect(button).not.toHaveClass(styles.buttonLarge);
});

test('renders a custom class', () => {
  render(<FeltButton className="custom-class">Button</FeltButton>);

  expect(screen.getByRole('button')).toHaveClass('custom-class');
});

test('renders block styling via display', () => {
  render(<FeltButton display={FeltButtonDisplay.block}>Button</FeltButton>);

  expect(screen.getByRole('button')).toHaveClass(styles.buttonBlock);
});

test('renders inline styling via display', () => {
  render(<FeltButton display={FeltButtonDisplay.inline}>Button</FeltButton>);

  expect(screen.getByRole('button')).toHaveClass(styles.buttonInline);
});

test('renders no-padding styling', () => {
  render(<FeltButton hasNoPadding>Button</FeltButton>);

  expect(screen.getByRole('button')).toHaveClass(styles.buttonNoPadding);
});

test('renders clicked styling', () => {
  render(<FeltButton isClicked>Button</FeltButton>);

  expect(screen.getByRole('button')).toHaveClass(styles.modifiers.clicked);
});

test('renders an icon before the label by default with the start modifier', () => {
  render(<FeltButton icon={<span data-testid="icon" />}>Button</FeltButton>);

  const button = screen.getByRole('button');
  const iconWrapper = screen.getByTestId('icon').parentElement;
  expect(iconWrapper).toBe(button.firstElementChild);
  expect(iconWrapper).toHaveClass(styles.buttonIcon);
  expect(iconWrapper).toHaveClass(styles.modifiers.start);
});

test('renders an icon after the label when iconPosition is end with the end modifier', () => {
  render(
    <FeltButton icon={<span data-testid="icon" />} iconPosition="end">
      Button
    </FeltButton>
  );

  const button = screen.getByRole('button');
  const iconWrapper = screen.getByTestId('icon').parentElement;
  expect(iconWrapper).toBe(button.lastElementChild);
  expect(iconWrapper).toHaveClass(styles.modifiers.end);
});

test('renders an icon-only button without a start or end modifier', () => {
  render(<FeltButton aria-label="Add" icon={<span data-testid="icon" />} />);

  const iconWrapper = screen.getByTestId('icon').parentElement;
  expect(iconWrapper).toHaveClass(styles.buttonIcon);
  expect(iconWrapper).not.toHaveClass(styles.modifiers.start);
  expect(iconWrapper).not.toHaveClass(styles.modifiers.end);
});

test('renders a disabled button', () => {
  render(<FeltButton isDisabled>Button</FeltButton>);

  expect(screen.getByRole('button')).toBeDisabled();
});

test('renders a focusable disabled button', () => {
  render(<FeltButton isAriaDisabled>Button</FeltButton>);

  const button = screen.getByRole('button');
  expect(button).toHaveClass(styles.modifiers.ariaDisabled);
  expect(button).toHaveAttribute('aria-disabled', 'true');
  expect(button).not.toBeDisabled();
});

test('renders an accessible name via aria-label', () => {
  render(<FeltButton aria-label="Close" icon={<span />} />);

  expect(screen.getByRole('button')).toHaveAccessibleName('Close');
});

test('forwards a ref to the button element', () => {
  const ref = createRef<HTMLButtonElement>();
  render(<FeltButton ref={ref}>Button</FeltButton>);

  expect(ref.current).toBe(screen.getByRole('button'));
});

test('renders an inline button without a variant class', () => {
  render(<FeltButton display={FeltButtonDisplay.inline}>Inline text</FeltButton>);

  const button = screen.getByRole('button', { name: 'Inline text' });
  expect(button.tagName).toBe('BUTTON');
  expect(button).toHaveClass(styles.button, styles.buttonInline);
  expect(button).not.toHaveClass(styles.buttonPrimary);
});

test('layers a status on top of a variant', () => {
  render(
    <FeltButton variant={FeltButtonVariant.secondary} status={FeltButtonStatus.danger}>
      Delete
    </FeltButton>
  );

  expect(screen.getByRole('button', { name: 'Delete' })).toHaveClass(styles.buttonSecondary, styles.buttonDanger);
});
