import { Fragment, useState } from 'react';
import {
  Badge,
  Checkbox,
  MenuToggle,
  MenuToggleElement,
  SearchInput,
  Select,
  SelectList,
  SelectOption,
  Toolbar,
  ToolbarContent,
  ToolbarFilter,
  ToolbarGroup,
  ToolbarItem
} from '@patternfly/react-core';

export const ToolbarClearFiltersBehavior: React.FunctionComponent = () => {
  const [searchValue, setSearchValue] = useState('');
  const [isStatusExpanded, setIsStatusExpanded] = useState(false);
  const [statusFilters, setStatusFilters] = useState<string[]>(['New', 'Pending']);
  const [hasClearAllFilters, setHasClearAllFilters] = useState(true);
  const [forceShowClearFiltersButton, setForceShowClearFiltersButton] = useState(false);
  const [isLabelGroupInline, setIsLabelGroupInline] = useState(false);

  const statusMenuItems = (
    <SelectList>
      {['New', 'Pending', 'Running', 'Cancelled'].map((status) => (
        <SelectOption hasCheckbox key={status} value={status} isSelected={statusFilters.includes(status)}>
          {status}
        </SelectOption>
      ))}
    </SelectList>
  );

  const clearAllFilters = () => {
    setSearchValue('');
    setStatusFilters([]);
  };

  const onSelect = (event: React.MouseEvent | React.ChangeEvent, selection: string) => {
    const checked = (event.target as HTMLInputElement).checked;
    setStatusFilters((prev) => (checked ? [...prev, selection] : prev.filter((value) => value !== selection)));
  };

  // The search input is treated as a filter even though it does not render a
  // filter label. The clear button therefore needs to be shown for it too.
  const hasSearchFilter = searchValue.trim().length > 0;

  return (
    <Fragment>
      <Toolbar
        id="toolbar-clear-filters-behavior"
        // Omitting the handler removes the "Clear all filters" button entirely.
        clearAllFilters={hasClearAllFilters ? clearAllFilters : undefined}
        // A search value counts as an applied filter, so keep the button visible
        // even though there are no ToolbarFilter labels for it.
        showClearFiltersButton={hasSearchFilter || forceShowClearFiltersButton}
        // Renders the filter labels and the clear button on the same line.
        isLabelGroupInline={isLabelGroupInline}
      >
        <ToolbarContent>
          <ToolbarItem>
            <SearchInput
              aria-label="Toolbar clear filters behavior example search input"
              value={searchValue}
              onChange={(_event, value) => setSearchValue(value)}
              onClear={() => setSearchValue('')}
            />
          </ToolbarItem>
          <ToolbarGroup variant="filter-group">
            <ToolbarFilter
              labels={statusFilters}
              deleteLabel={(_category, label) => {
                const value = label as string;
                setStatusFilters((prev) => prev.filter((item) => item !== value));
              }}
              deleteLabelGroup={() => setStatusFilters([])}
              categoryName="Status"
            >
              <Select
                aria-label="Status"
                role="menu"
                toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                  <MenuToggle
                    ref={toggleRef}
                    onClick={() => setIsStatusExpanded((prev) => !prev)}
                    isExpanded={isStatusExpanded}
                    style={
                      {
                        width: '140px'
                      } as React.CSSProperties
                    }
                  >
                    Status
                    {statusFilters.length > 0 && <Badge isRead>{statusFilters.length}</Badge>}
                  </MenuToggle>
                )}
                onSelect={onSelect}
                selected={statusFilters}
                isOpen={isStatusExpanded}
                onOpenChange={(isOpen) => setIsStatusExpanded(isOpen)}
              >
                {statusMenuItems}
              </Select>
            </ToolbarFilter>
          </ToolbarGroup>
        </ToolbarContent>
      </Toolbar>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          marginTop: '16px'
        }}
      >
        <Checkbox
          id="has-clear-all-filters"
          label="Pass a clearAllFilters handler (the button is hidden when it is missing)"
          isChecked={hasClearAllFilters}
          onChange={(_event, checked) => setHasClearAllFilters(checked)}
        />
        <Checkbox
          id="force-show-clear-filters-button"
          label="Show the clear all filters button when there is no search or filter labels"
          isChecked={forceShowClearFiltersButton}
          onChange={(_event, checked) => setForceShowClearFiltersButton(checked)}
        />
        <Checkbox
          id="is-label-group-inline"
          label="Render filter labels and the clear all filters button on the same line"
          isChecked={isLabelGroupInline}
          onChange={(_event, checked) => setIsLabelGroupInline(checked)}
        />
      </div>
    </Fragment>
  );
};
