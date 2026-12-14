import { render, screen } from '@testing-library/react';
import { PageSidebar } from '../PageSidebar';
import { PageSidebarBody } from '../PageSidebarBody';
import { PageSidebarHeader } from '../PageSidebarHeader';
import styles from '@patternfly/react-styles/css/components/Page/page';

test(`Renders with ${styles.pageSidebarMain} wrapper`, () => {
  render(<PageSidebar data-testid="sidebar">Test</PageSidebar>);

  expect(screen.getByText('Test')).toHaveClass(styles.pageSidebarMain);
});

test('supports custom sidebar header content', () => {
  render(
    <PageSidebar>
      <PageSidebarHeader>Sidebar title</PageSidebarHeader>
      <PageSidebarBody>Navigation</PageSidebarBody>
    </PageSidebar>
  );

  expect(screen.getByText('Sidebar title')).toHaveClass(styles.pageSidebarTitle);
});

test('supports custom sidebar header content', () => {
  render(
    <PageSidebar header="Sidebar title">
      <PageSidebarBody>Navigation</PageSidebarBody>
    </PageSidebar>
  );

  expect(screen.getByText('Sidebar title')).toHaveClass(styles.pageSidebarTitle);
});

test('does not render a sidebar header by default', () => {
  render(<PageSidebar>Navigation</PageSidebar>);

  expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  expect(screen.getByText('Navigation')).toHaveClass(styles.pageSidebarMain);
});
