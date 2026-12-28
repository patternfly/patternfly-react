import styles from '@patternfly/react-styles/css/components/Popover/popover';
import { css } from '@patternfly/react-styles';

export interface PopoverFooterProps extends React.HTMLProps<HTMLDivElement> {
  /** Element used to wrap the popover footer. */
  component?: 'footer' | 'div';
  /** Additional classes added to the Popover footer */
  className?: string;
  /** Footer node */
  children: React.ReactNode;
}

export const PopoverFooter: React.FunctionComponent<PopoverFooterProps> = ({
  children,
  component: Component = 'footer',
  className = '',
  ...props
}: PopoverFooterProps) => (
  <Component className={css(styles.popoverFooter, className)} {...props}>
    {children}
  </Component>
);
PopoverFooter.displayName = 'PopoverFooter';
