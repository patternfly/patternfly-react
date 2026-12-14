import styles from '@patternfly/react-styles/css/components/Page/page';
import { css } from '@patternfly/react-styles';

export interface PageSidebarHeaderProps extends React.HTMLProps<HTMLDivElement> {
  /** Content rendered inside the page sidebar title */
  children?: React.ReactNode;
  /** Additional classes added to the page sidebar header */
  className?: string;
}

export const PageSidebarHeader: React.FunctionComponent<PageSidebarHeaderProps> = ({
  children,
  className,
  ...props
}) => (
  <div className={css(styles.pageSidebarHeader, className)} {...props}>
    <h2 className={css(styles.pageSidebarTitle)}>{children}</h2>
  </div>
);
PageSidebarHeader.displayName = 'PageSidebarHeader';
