import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import styles from '@rh-felt/react-styles/css/components/FeltButton/felt-button';
import { FeltButton, feltButtonSizes, feltButtonVariants } from '../FeltButton';

test('renders a primary button by default', () => {
  render(<FeltButton>Save</FeltButton>);

  const button = screen.getByRole('button', { name: 'Save' });
  expect(button).toHaveClass(styles.feltButton);
  expect(button).toHaveClass(styles.modifiers.primary);
  expect(button).toHaveClass(styles.modifiers.md);
  expect(button).toHaveAttribute('type', 'button');
});

feltButtonVariants.forEach((variant) => {
  test(`renders the ${variant} variant class`, () => {
    render(<FeltButton variant={variant}>{variant} button</FeltButton>);

    expect(screen.getByRole('button')).toHaveClass(styles.modifiers[variant]);
  });
});

feltButtonSizes.forEach((size) => {
  test(`renders the ${size} size class`, () => {
    render(<FeltButton size={size}>Sized button</FeltButton>);

    expect(screen.getByRole('button')).toHaveClass(styles.modifiers[size]);
  });
});

test('renders a custom class', () => {
  render(<FeltButton className="custom-class">Button</FeltButton>);

  expect(screen.getByRole('button')).toHaveClass('custom-class');
});

test('renders block styling', () => {
  render(<FeltButton isBlock>Button</FeltButton>);

  expect(screen.getByRole('button')).toHaveClass(styles.modifiers.block);
});

test('renders an icon before the label by default', () => {
  render(<FeltButton icon={<span data-testid="icon" />}>Button</FeltButton>);

  const button = screen.getByRole('button');
  expect(screen.getByTestId('icon').parentElement).toBe(button.firstElementChild);
});

test('renders an icon after the label when iconPosition is end', () => {
  render(
    <FeltButton icon={<span data-testid="icon" />} iconPosition="end">
      Button
    </FeltButton>
  );

  const button = screen.getByRole('button');
  expect(screen.getByTestId('icon').parentElement).toBe(button.lastElementChild);
});

test('renders a disabled button', () => {
  render(<FeltButton isDisabled>Button</FeltButton>);

  expect(screen.getByRole('button')).toBeDisabled();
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
