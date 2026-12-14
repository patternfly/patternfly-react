import { Component, RefObject } from 'react';
import styles from '@patternfly/react-styles/css/components/Toolbar/toolbar';
import extensionStyles from '@patternfly/react-styles/css/components/Toolbar/toolbar-extension';
import { css } from '@patternfly/react-styles';

import { ToolbarItem } from './ToolbarItem';
import { Button } from '../Button';
import { ToolbarGroup } from './ToolbarGroup';
import { globalBreakpoints } from './ToolbarUtils';
import { PickOptional } from '../../helpers/typeUtils';

export interface ToolbarLabelGroupContentProps extends React.HTMLProps<HTMLDivElement> {
  /** Classes applied to root element of the data toolbar content row */
  className?: string;
  /** Flag indicating if a data toolbar toggle group's expandable content is expanded */
  isExpanded?: boolean;
  /** Label group content reference for passing to data toolbar children */
  labelGroupContentRef?: RefObject<any>;
  /** optional callback for clearing all filters in the toolbar */
  clearAllFilters?: () => void;
  /** Flag indicating that the clear all filters button should be visible */
  showClearFiltersButton: boolean;
  /** Text to display in the clear all filters button */
  clearFiltersButtonText?: string;
  /** Total number of filters currently being applied across all ToolbarFilter components */
  numberOfFilters: number;
  /** Text to display in the total number of applied filters ToolbarFilter */
  numberOfFiltersText?: (numberOfFilters: number) => string;
  /** Flag indicating the filter labels and the clear all filters button should be rendered on the same line */
  isLabelGroupInline?: boolean;
  /** The breakpoint at which the listed filters in label groups are collapsed down to a summary */
  collapseListedFiltersBreakpoint?: 'all' | 'md' | 'lg' | 'xl' | '2xl';
  /** Custom additional content appended to the generated labels. To maintain spacing and styling, each node should be a ToolbarItem or ToolbarGroup. This property will remove the built in "Clear all filters" button. */
  customLabelGroupContent?: React.ReactNode;
}

class ToolbarLabelGroupContent extends Component<ToolbarLabelGroupContentProps, { viewportWidth: number }> {
  static displayName = 'ToolbarLabelGroupContent';
  static defaultProps: PickOptional<ToolbarLabelGroupContentProps> = {
    clearFiltersButtonText: 'Clear all filters',
    collapseListedFiltersBreakpoint: 'lg',
    numberOfFiltersText: (numberOfFilters: number) => `${numberOfFilters} filters applied`
  };

  state = {
    viewportWidth: 1200
  };

  handleResize = () => {
    this.setState({ viewportWidth: window.innerWidth });
  };

  componentDidMount() {
    this.handleResize();
    window.addEventListener('resize', this.handleResize);
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.handleResize);
  }

  render() {
    const {
      className,
      isExpanded,
      labelGroupContentRef,
      clearAllFilters,
      showClearFiltersButton,
      clearFiltersButtonText,
      collapseListedFiltersBreakpoint,
      numberOfFilters,
      numberOfFiltersText,
      isLabelGroupInline,
      customLabelGroupContent,
      ...props
    } = this.props;

    const clearLabelGroups = () => {
      clearAllFilters?.();
    };

    let collapseListedFilters = false;
    if (collapseListedFiltersBreakpoint === 'all') {
      collapseListedFilters = true;
    } else if (collapseListedFiltersBreakpoint) {
      collapseListedFilters = this.state.viewportWidth < globalBreakpoints[collapseListedFiltersBreakpoint];
    }

    // Keep the label group row visible when the clear button is shown on its own,
    // such as when a search input is the only active filter.
    const hasLabelGroupContent = numberOfFilters > 0 || showClearFiltersButton;
    const isHidden = !hasLabelGroupContent || isExpanded;
    const showNumberOfFilters = collapseListedFilters && numberOfFilters > 0 && !isExpanded;
    const showDefaultClearFilter = showClearFiltersButton && !isExpanded && !customLabelGroupContent;

    const labelGroup = (
      <ToolbarGroup
        className={css(collapseListedFilters && styles.modifiers.hidden)}
        {...(collapseListedFilters && { hidden: true })}
        {...(collapseListedFilters && { 'aria-hidden': true })}
      />
    );

    const actionGroup =
      showNumberOfFilters || showDefaultClearFilter || customLabelGroupContent ? (
        <ToolbarGroup variant="action-group-inline">
          {showNumberOfFilters && <ToolbarItem>{numberOfFiltersText(numberOfFilters)}</ToolbarItem>}
          {showDefaultClearFilter && (
            <ToolbarItem>
              <Button variant="link" onClick={clearLabelGroups} isInline>
                {clearFiltersButtonText}
              </Button>
            </ToolbarItem>
          )}
          {customLabelGroupContent && customLabelGroupContent}
        </ToolbarGroup>
      ) : null;

    return (
      <div
        className={css(
          styles.toolbarContent,
          isHidden && styles.modifiers.hidden,
          isLabelGroupInline && extensionStyles.modifiers.labelGroupInline,
          className
        )}
        {...(isHidden && { hidden: true })}
        ref={labelGroupContentRef}
        {...props}
      >
        {labelGroup}
        {actionGroup}
      </div>
    );
  }
}

export { ToolbarLabelGroupContent };
