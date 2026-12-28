import { css } from '@patternfly/react-styles';
import styles from '@patternfly/react-styles/css/components/Popover/popover';
import { PopoverHeaderIcon } from './PopoverHeaderIcon';
import { PopoverHeaderText } from './PopoverHeaderText';

export interface PopoverHeaderProps extends Omit<React.HTMLProps<HTMLHeadingElement>, 'size'> {
  /** Element used to wrap the popover header. */
  component?: 'header' | 'div';
  /** Content of the popover header. */
  children: React.ReactNode;
  /** Indicates the header contains an icon. */
  icon?: React.ReactNode;
  /** Class to be applied to the header. */
  className?: string;
  /** Heading level of the header title */
  titleHeadingLevel?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** Severity variants for an alert popover. This modifies the color of the header to match the severity. */
  alertSeverityVariant?: 'custom' | 'info' | 'warning' | 'success' | 'danger';
  /** Id of the header */
  id?: string;
  /** Text announced by screen reader when alert severity variant is set to indicate severity level */
  alertSeverityScreenReaderText?: string;
}

export const PopoverHeader: React.FunctionComponent<PopoverHeaderProps> = ({
  children,
  component: Component = 'header',
  icon,
  className,
  titleHeadingLevel = 'h6',
  alertSeverityVariant,
  id,
  alertSeverityScreenReaderText,
  ...props
}: PopoverHeaderProps) => (
  <Component className={css(styles.popoverHeader, className)} {...props}>
    <div className={css(styles.popoverTitle)} id={id}>
      {icon && <PopoverHeaderIcon>{icon}</PopoverHeaderIcon>}
      <PopoverHeaderText headingLevel={titleHeadingLevel}>
        {alertSeverityVariant && alertSeverityScreenReaderText && (
          <span className="pf-v6-screen-reader">{alertSeverityScreenReaderText}</span>
        )}
        {children}
      </PopoverHeaderText>
    </div>
  </Component>
);
PopoverHeader.displayName = 'PopoverHeader';
