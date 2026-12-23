import { Children, Component, createRef, isValidElement } from 'react';
import styles from '@patternfly/react-styles/css/components/Tabs/tabs';
import { css } from '@patternfly/react-styles';
import { PickOptional } from '../../helpers/typeUtils';
import RhMicronsCaretLeftIcon from '@patternfly/react-icons/dist/esm/icons/rh-microns-caret-left-icon';
import RhMicronsCaretRightIcon from '@patternfly/react-icons/dist/esm/icons/rh-microns-caret-right-icon';
import RhMicronsCaretDownIcon from '@patternfly/react-icons/dist/esm/icons/rh-microns-caret-down-icon';
import RhUiAddIcon from '@patternfly/react-icons/dist/esm/icons/rh-ui-add-icon';
import {
  isElementInView,
  formatBreakpointMods,
  getLanguageDirection,
  getInlineStartProperty
} from '../../helpers/util';
import { TabContent } from './TabContent';
import { TabProps } from './Tab';
import { TabsContextProvider } from './TabsContext';
import { OverflowTab, HorizontalOverflowPopperProps } from './OverflowTab';
import { Button } from '../Button';
import { getOUIAProps, OUIAProps, canUseDOM } from '../../helpers';
import { SSRSafeIds } from '../../helpers/SSRSafeIds/SSRSafeIds';
import { GenerateId } from '../../helpers/GenerateId/GenerateId';
import linkAccentLength from '@patternfly/react-tokens/dist/esm/c_tabs_link_accent_length';
import linkAccentStart from '@patternfly/react-tokens/dist/esm/c_tabs_link_accent_start';

export enum TabsComponent {
  div = 'div',
  nav = 'nav'
}
export interface HorizontalOverflowObject {
  /** Flag which shows the count of overflowing tabs when enabled */
  showTabCount?: boolean;
  /** The text which displays when an overflowing tab isn't selected */
  defaultTitleText?: string;
  /** The aria label applied to the button which toggles the tab overflow menu */
  toggleAriaLabel?: string;
  /** Additional props to spread to the popper menu. */
  popperProps?: HorizontalOverflowPopperProps;
}

type TabElement = React.ReactElement<TabProps, React.JSXElementConstructor<TabProps>>;
type TabsChild = TabElement | boolean | null | undefined;

export interface TabsProps
  extends Omit<React.HTMLProps<HTMLElement | HTMLDivElement>, 'onSelect' | 'onToggle'>, OUIAProps {
  /** Content rendered inside the tabs component. Only `Tab` components or expressions resulting in a falsy value are allowed here. */
  children: TabsChild | TabsChild[];
  /** Additional classes added to the tabs */
  className?: string;
  /** Tabs background color variant */
  variant?: 'default' | 'secondary';
  /** The index of the active tab */
  activeKey?: number | string;
  /** The index of the default active tab. Set this for uncontrolled Tabs */
  defaultActiveKey?: number | string;
  /** Callback to handle tab selection */
  onSelect?: (event: React.MouseEvent<HTMLElement, MouseEvent>, eventKey: TabProps['eventKey']) => void;
  /** Callback to handle tab closing and adds a basic close button to all tabs. This is overridden by the tab actions property. */
  onClose?: (event: React.MouseEvent<HTMLElement, MouseEvent>, eventKey: TabProps['eventKey']) => void;
  /** Callback for the add button. Passing this property inserts the add button */
  onAdd?: (event: React.MouseEvent<HTMLElement, MouseEvent>) => void;
  /** Aria-label for the add button */
  addButtonAriaLabel?: string;
  /** A readable string to create an accessible name for the tablist element. This can be used to differentiate multiple tablists on a page, and should be used for subtabs. */
  tabListAriaLabel?: string;
  /** Id of an element that provides an accessible name for the tablist. Use this when a visible label already exists on the page. */
  tabListAriaLabelledBy?: string;
  /** Uniquely identifies the tabs */
  id?: string;
  /** Flag indicating that the add button is disabled when onAdd is passed in */
  isAddButtonDisabled?: boolean;
  /** Enables the filled tab list layout */
  isFilled?: boolean;
  /** Enables subtab tab styling */
  isSubtab?: boolean;
  /** @beta Enables horizontal nav tab styling */
  isNav?: boolean;
  /** Enables box styling to the tab component */
  isBox?: boolean;
  /** Enables vertical tab styling */
  isVertical?: boolean;
  /** Disables border bottom tab styling on tabs. Defaults to false. To remove the bottom border, set this prop to true. */
  hasNoBorderBottom?: boolean;
  /** @deprecated Please use backScrollAriaLabel. Aria-label for the left scroll button */
  leftScrollAriaLabel?: string;
  /** @deprecated Please use forwardScrollAriaLabel. Aria-label for the right scroll button */
  rightScrollAriaLabel?: string;
  /** Aria-label for the back scroll button */
  backScrollAriaLabel?: string;
  /** Aria-label for the forward scroll button */
  forwardScrollAriaLabel?: string;
  /** Determines the outer wrapper element for the Tabs container. Use "nav" to define a navigation region. To customize an individual tab's button or link, use the component property of Tab instead. */
  component?: 'div' | 'nav';
  /** Provides an accessible label for the tabs. Labels should be unique for each set of tabs that are present on a page. When component is set to nav, this prop should be defined to differentiate the tabs from other navigation regions on the page. */
  'aria-label'?: string;
  /** Waits until the first "enter" transition to mount tab children (add them to the DOM) */
  mountOnEnter?: boolean;
  /** Unmounts tab children (removes them from the DOM) when they are no longer visible */
  unmountOnExit?: boolean;
  /** Flag indicates that the tabs should use page insets. */
  usePageInsets?: boolean;
  /** Insets at various breakpoints. */
  inset?: {
    default?: 'insetNone' | 'insetSm' | 'insetMd' | 'insetLg' | 'insetXl' | 'inset2xl';
    sm?: 'insetNone' | 'insetSm' | 'insetMd' | 'insetLg' | 'insetXl' | 'inset2xl';
    md?: 'insetNone' | 'insetSm' | 'insetMd' | 'insetLg' | 'insetXl' | 'inset2xl';
    lg?: 'insetNone' | 'insetSm' | 'insetMd' | 'insetLg' | 'insetXl' | 'inset2xl';
    xl?: 'insetNone' | 'insetSm' | 'insetMd' | 'insetLg' | 'insetXl' | 'inset2xl';
    '2xl'?: 'insetNone' | 'insetSm' | 'insetMd' | 'insetLg' | 'insetXl' | 'inset2xl';
  };
  /** Enable expandable vertical tabs at various breakpoints. (isVertical should be set to true for this to work) */
  expandable?: {
    default?: 'expandable' | 'nonExpandable';
    sm?: 'expandable' | 'nonExpandable';
    md?: 'expandable' | 'nonExpandable';
    lg?: 'expandable' | 'nonExpandable';
    xl?: 'expandable' | 'nonExpandable';
    '2xl'?: 'expandable' | 'nonExpandable';
  };
  /** Flag to indicate if the vertical tabs are expanded */
  isExpanded?: boolean;
  /** Flag indicating the default expanded state for uncontrolled expand/collapse of */
  defaultIsExpanded?: boolean;
  /** Text that appears in the expandable toggle */
  toggleText?: string;
  /** Aria-label for the expandable toggle */
  toggleAriaLabel?: string;
  /** Callback function to toggle the expandable tabs. */
  onToggle?: (event: React.MouseEvent, isExpanded: boolean) => void;
  /** Flag which places overflowing tabs into a menu triggered by the last tab. Additionally an object can be passed with custom settings for the overflow tab. */
  isOverflowHorizontal?: boolean | HorizontalOverflowObject;
  /** Value to overwrite the randomly generated data-ouia-component-id.*/
  ouiaId?: number | string;
  /** Set the value of data-ouia-safe. Only set to true when the component is in a static state, i.e. no animations are occurring. At all other times, this value must be false. */
  ouiaSafe?: boolean;
}

const variantStyle = {
  default: '',
  secondary: styles.modifiers.secondary
};

const getHashFromHref = (href?: string) => {
  const hashIndex = href?.indexOf('#') ?? -1;

  return hashIndex >= 0 ? href.slice(hashIndex) : undefined;
};

const getTabHashActiveKey = ({ children, component, isNav }: Pick<TabsProps, 'children' | 'component' | 'isNav'>) => {
  if (!canUseDOM || !(component === TabsComponent.nav || isNav) || !window.location.hash) {
    return undefined;
  }

  return Children.toArray(children)
    .filter((child): child is TabElement => isValidElement(child))
    .filter(({ props }) => !props.isHidden)
    .find(
      ({ props }) => !props.isDisabled && !props.isAriaDisabled && getHashFromHref(props.href) === window.location.hash
    )?.props.eventKey;
};

interface TabsState {
  /** Used to signal if the scroll buttons should be used  */
  enableScrollButtons: boolean;
  /** Used to control if the scroll buttons should be shown to the user via the pf-m-scrollable class */
  showScrollButtons: boolean;
  /** Used to control if the scroll buttons should be rendered. Rendering must occur before the scroll buttons are
   * shown and rendering must be stopped after they stop being shown to preserve CSS transitions.
   */
  renderScrollButtons: boolean;
  disableBackScrollButton: boolean;
  disableForwardScrollButton: boolean;
  shownKeys: (string | number)[];
  uncontrolledActiveKey: number | string | undefined;
  initialActiveKey: number | string | undefined;
  uncontrolledIsExpandedLocal: boolean;
  overflowingTabCount: number;
  isInitializingAccent: boolean;
  currentLinkAccentLength: string;
  currentLinkAccentStart: string;
}

class Tabs extends Component<TabsProps, TabsState> {
  static displayName = 'Tabs';
  tabList = createRef<HTMLUListElement>();
  leftScrollButtonRef = createRef<HTMLButtonElement>();
  private container: HTMLElement | null = null;
  private direction = 'ltr';
  private resizeObserver?: ResizeObserver;
  private resizeFrame?: number;
  private lastObservedWidth: number | undefined;
  constructor(props: TabsProps) {
    super(props);
    const hashActiveKey = getTabHashActiveKey(props);

    this.state = {
      enableScrollButtons: false,
      showScrollButtons: false,
      renderScrollButtons: false,
      disableBackScrollButton: true,
      disableForwardScrollButton: true,
      shownKeys: [hashActiveKey ?? this.props.defaultActiveKey ?? this.props.activeKey],
      uncontrolledActiveKey: hashActiveKey ?? this.props.defaultActiveKey,
      initialActiveKey: this.props.defaultActiveKey === undefined ? hashActiveKey : undefined,
      uncontrolledIsExpandedLocal: this.props.defaultIsExpanded,
      overflowingTabCount: 0,
      isInitializingAccent: true,
      currentLinkAccentLength: linkAccentLength.value,
      currentLinkAccentStart: linkAccentStart.value
    };

    if (this.props.isVertical && this.props.expandable !== undefined) {
      if (!this.props.toggleAriaLabel && !this.props.toggleText) {
        // eslint-disable-next-line no-console
        console.error(
          'Tabs:',
          'toggleAriaLabel or the toggleText prop is required to make the toggle button accessible'
        );
      }
    }
  }

  scrollTimeout: NodeJS.Timeout = null;

  static defaultProps: PickOptional<TabsProps> = {
    activeKey: 0,
    onSelect: () => undefined as any,
    isFilled: false,
    isSubtab: false,
    isNav: false,
    isVertical: false,
    isBox: false,
    hasNoBorderBottom: false,
    leftScrollAriaLabel: 'Scroll left',
    backScrollAriaLabel: 'Scroll back',
    rightScrollAriaLabel: 'Scroll right',
    forwardScrollAriaLabel: 'Scroll forward',
    mountOnEnter: false,
    unmountOnExit: false,
    ouiaSafe: true,
    variant: 'default',

    onToggle: (_event: React.MouseEvent, _isExpanded: boolean): void => undefined
  };

  handleTabClick(
    event: React.MouseEvent<HTMLElement, MouseEvent>,
    eventKey: number | string,
    tabContentRef: React.RefObject<any>,
    isCustomComponent = false
  ) {
    const { shownKeys, initialActiveKey } = this.state;
    const { onSelect, defaultActiveKey, component, isNav } = this.props;

    if (
      !isCustomComponent &&
      event.currentTarget instanceof HTMLAnchorElement &&
      event.currentTarget.hasAttribute('href')
    ) {
      event.preventDefault();

      if (canUseDOM && (component === TabsComponent.nav || isNav)) {
        window.history.pushState(null, '', event.currentTarget.href);
      }
    }

    // if defaultActiveKey Tabs are uncontrolled, set new active key internally
    if (defaultActiveKey !== undefined) {
      this.setState({
        uncontrolledActiveKey: eventKey
      });
    } else {
      if (initialActiveKey !== undefined) {
        this.setState({ initialActiveKey: undefined });
      }
      onSelect(event, eventKey);
    }

    // process any tab content sections outside of the component
    if (tabContentRef) {
      Children.toArray(this.props.children)
        .filter((child): child is TabElement => isValidElement(child))
        .filter(({ props }) => props.tabContentRef && props.tabContentRef.current)
        .forEach((child) => (child.props.tabContentRef.current.hidden = true));
      // most recently selected tabContent
      if (tabContentRef.current) {
        tabContentRef.current.hidden = false;
      }
    }
    if (this.props.mountOnEnter) {
      this.setState({
        shownKeys: shownKeys.concat(eventKey)
      });
    }
  }

  countOverflowingElements = (container: HTMLUListElement) => {
    const elements = Array.from(container.children);
    return elements.filter((element) => !isElementInView(container, element as HTMLElement, false)).length;
  };

  handleScrollButtons = () => {
    const { isOverflowHorizontal: isOverflowHorizontal } = this.props;
    // add debounce to the scroll event
    clearTimeout(this.scrollTimeout);
    this.scrollTimeout = setTimeout(() => {
      const container = this.tabList.current;
      let disableBackScrollButton = true;
      let disableForwardScrollButton = true;
      let enableScrollButtons = false;
      let overflowingTabCount = 0;

      if (container && !this.props.isVertical && !isOverflowHorizontal) {
        // get first element and check if it is in view
        const overflowOnLeft = !isElementInView(container, container.firstChild as HTMLElement, false);
        // get last element and check if it is in view
        const overflowOnRight = !isElementInView(container, container.lastChild as HTMLElement, false);

        enableScrollButtons = overflowOnLeft || overflowOnRight;

        disableBackScrollButton = !overflowOnLeft;
        disableForwardScrollButton = !overflowOnRight;
      }

      if (isOverflowHorizontal) {
        overflowingTabCount = this.countOverflowingElements(container);
      }

      this.setState({
        enableScrollButtons,
        disableBackScrollButton,
        disableForwardScrollButton,
        overflowingTabCount
      });
    }, 100);
  };

  scrollBack = () => {
    // find first Element that is fully in view on the left, then scroll to the element before it
    if (this.tabList.current) {
      const container = this.tabList.current;
      const childrenArr = Array.from(container.children);
      let firstElementInView: any;
      let lastElementOutOfView: any;
      let i;
      for (i = 0; i < childrenArr.length && !firstElementInView; i++) {
        if (isElementInView(container, childrenArr[i] as HTMLElement, false)) {
          firstElementInView = childrenArr[i];
          lastElementOutOfView = childrenArr[i - 1];
        }
      }
      if (lastElementOutOfView) {
        if (this.direction === 'ltr') {
          // LTR scrolls left to go back
          container.scrollLeft -= lastElementOutOfView.scrollWidth;
        } else {
          // RTL scrolls right to go back
          container.scrollLeft += lastElementOutOfView.scrollWidth;
        }
      }
    }
  };

  scrollForward = () => {
    // find last Element that is fully in view on the right, then scroll to the element after it
    if (this.tabList.current) {
      const container = this.tabList.current as any;
      const childrenArr = Array.from(container.children);
      let lastElementInView: any;
      let firstElementOutOfView: any;
      for (let i = childrenArr.length - 1; i >= 0 && !lastElementInView; i--) {
        if (isElementInView(container, childrenArr[i] as HTMLElement, false)) {
          lastElementInView = childrenArr[i];
          firstElementOutOfView = childrenArr[i + 1];
        }
      }
      if (firstElementOutOfView) {
        if (this.direction === 'ltr') {
          // LTR scrolls right to go forward
          container.scrollLeft += firstElementOutOfView.scrollWidth;
        } else {
          // RTL scrolls left to go forward
          container.scrollLeft -= firstElementOutOfView.scrollWidth;
        }
      }
    }
  };

  hideScrollButtons = () => {
    const { enableScrollButtons, renderScrollButtons, showScrollButtons } = this.state;
    if (!enableScrollButtons && !showScrollButtons && renderScrollButtons) {
      this.setState({ renderScrollButtons: false });
    }
  };

  setAccentStyles = (shouldInitializeStyle?: boolean) => {
    const currentItem = this.tabList.current.querySelector('li.pf-m-current') as HTMLElement;
    if (!currentItem) {
      return;
    }

    const { isVertical } = this.props;
    const { offsetWidth, offsetHeight, offsetTop } = currentItem;
    const lengthValue = isVertical ? offsetHeight : offsetWidth;
    const startValue = isVertical ? offsetTop : getInlineStartProperty(currentItem, this.tabList.current);
    this.setState({
      currentLinkAccentLength: `${lengthValue}px`,
      currentLinkAccentStart: `${startValue}px`,
      ...(shouldInitializeStyle && { isInitializingAccent: true })
    });

    setTimeout(() => {
      this.setState({ isInitializingAccent: false });
    }, 0);
  };

  handleResize = () => {
    this.lastObservedWidth = undefined;
    this.updateLayout();
  };

  private updateLayout = () => {
    if (this.tabList.current) {
      this.handleScrollButtons();
      this.setAccentStyles();
    }
  };

  private setContainer = (container: HTMLElement | null) => {
    if (this.container) {
      this.resizeObserver?.unobserve(this.container);
      if (this.resizeFrame !== undefined) {
        window.cancelAnimationFrame(this.resizeFrame);
      }
    }
    this.container = container;
    this.lastObservedWidth = undefined;
    if (container && canUseDOM && window.ResizeObserver) {
      this.resizeObserver = new window.ResizeObserver(([entry]) => {
        if (!entry || entry.target !== this.container || entry.contentRect.width === this.lastObservedWidth) {
          return;
        }
        this.lastObservedWidth = entry.contentRect.width;
        if (this.resizeFrame !== undefined) {
          window.cancelAnimationFrame(this.resizeFrame);
        }
        this.resizeFrame = window.requestAnimationFrame(this.updateLayout);
      });
      this.resizeObserver.observe(container);
    }
  };

  componentDidMount() {
    if (!this.props.isVertical) {
      if (canUseDOM) {
        window.addEventListener('resize', this.handleResize);
      }
      this.direction = getLanguageDirection(this.tabList.current);
      // call the handle resize function to check if scroll buttons should be shown
      this.handleScrollButtons();
    }

    this.setAccentStyles(true);
  }

  componentWillUnmount() {
    if (canUseDOM) {
      window.removeEventListener('resize', this.handleResize);
    }
    clearTimeout(this.scrollTimeout);
    this.leftScrollButtonRef.current?.removeEventListener('transitionend', this.hideScrollButtons);
  }

  componentDidUpdate(prevProps: TabsProps, prevState: TabsState) {
    if (canUseDOM && prevProps.isVertical !== this.props.isVertical) {
      if (this.props.isVertical) {
        window.removeEventListener('resize', this.handleResize);
      } else {
        window.addEventListener('resize', this.handleResize);
      }
    }
    this.direction = getLanguageDirection(this.tabList.current);
    const { activeKey, mountOnEnter, isOverflowHorizontal, children, defaultActiveKey } = this.props;
    const { shownKeys, overflowingTabCount, enableScrollButtons, uncontrolledActiveKey, initialActiveKey } = this.state;
    const isOnCloseUpdate = !!prevProps.onClose !== !!this.props.onClose;

    if (
      (defaultActiveKey !== undefined && prevState.uncontrolledActiveKey !== uncontrolledActiveKey) ||
      (defaultActiveKey === undefined && prevProps.activeKey !== activeKey) ||
      isOnCloseUpdate
    ) {
      this.setAccentStyles(isOnCloseUpdate);
    }

    if (prevProps.activeKey !== activeKey && mountOnEnter && shownKeys.indexOf(activeKey) < 0) {
      this.setState({
        shownKeys: shownKeys.concat(activeKey)
      });
    }

    if (defaultActiveKey === undefined && prevProps.activeKey !== activeKey && initialActiveKey !== undefined) {
      this.setState({ initialActiveKey: undefined });
    }

    if (
      prevProps.children &&
      children &&
      Children.toArray(prevProps.children).length !== Children.toArray(children).length
    ) {
      this.handleScrollButtons();
      this.setAccentStyles(true);
    }

    const currentOverflowingTabCount = this.countOverflowingElements(this.tabList.current);
    if (isOverflowHorizontal && currentOverflowingTabCount) {
      this.setState({ overflowingTabCount: currentOverflowingTabCount + overflowingTabCount });
    }

    if (!prevState.enableScrollButtons && enableScrollButtons) {
      this.setState({ renderScrollButtons: true });
      setTimeout(() => {
        // Remove any existing listener before adding a new one to prevent accumulation
        this.leftScrollButtonRef.current?.removeEventListener('transitionend', this.hideScrollButtons);
        this.leftScrollButtonRef.current?.addEventListener('transitionend', this.hideScrollButtons);
        this.setState({ showScrollButtons: true });
      }, 100);
    } else if (prevState.enableScrollButtons && !enableScrollButtons) {
      this.setState({ showScrollButtons: false });
    }

    if (prevState.uncontrolledIsExpandedLocal !== this.state.uncontrolledIsExpandedLocal) {
      this.setAccentStyles(true);
    }
  }

  static getDerivedStateFromProps(nextProps: TabsProps, prevState: TabsState) {
    if (prevState.uncontrolledActiveKey === undefined) {
      return null;
    }

    const childrenHasTabWithActiveEventKey = Children.toArray(nextProps.children)
      .filter((child): child is TabElement => isValidElement(child))
      .some(({ props }) => props.eventKey === prevState.uncontrolledActiveKey);

    // if uncontrolledActiveKey is an existing eventKey of any Tab of nextProps.children --> don't update uncontrolledActiveKey
    if (childrenHasTabWithActiveEventKey) {
      return null;
    }

    // otherwise update state derived from nextProps.defaultActiveKey
    return {
      uncontrolledActiveKey: nextProps.defaultActiveKey,
      shownKeys: nextProps.defaultActiveKey !== undefined ? [nextProps.defaultActiveKey] : [nextProps.activeKey] // only for mountOnEnter case
    };
  }

  render() {
    const {
      className,
      children,
      activeKey,
      defaultActiveKey,
      id,
      isAddButtonDisabled,
      isFilled,
      isSubtab,
      isNav,
      isVertical,
      isBox,
      hasNoBorderBottom,
      leftScrollAriaLabel,
      rightScrollAriaLabel,
      backScrollAriaLabel,
      forwardScrollAriaLabel,
      'aria-label': ariaLabel,
      component,
      ouiaId,
      ouiaSafe,
      mountOnEnter,
      unmountOnExit,
      usePageInsets,
      inset,
      variant,
      expandable,
      isExpanded,
      defaultIsExpanded,
      toggleText,
      toggleAriaLabel,
      addButtonAriaLabel,
      tabListAriaLabel,
      tabListAriaLabelledBy,
      onToggle,
      onClose,
      onAdd,
      isOverflowHorizontal: isOverflowHorizontal,
      ...props
    } = this.props;
    const {
      showScrollButtons,
      renderScrollButtons,
      disableBackScrollButton,
      disableForwardScrollButton,
      shownKeys,
      uncontrolledActiveKey,
      initialActiveKey,
      uncontrolledIsExpandedLocal,
      overflowingTabCount,
      isInitializingAccent,
      currentLinkAccentLength,
      currentLinkAccentStart
    } = this.state;
    const filteredChildren = Children.toArray(children)
      .filter((child): child is TabElement => isValidElement(child))
      .filter(({ props }) => !props.isHidden);

    const filteredChildrenWithoutOverflow = filteredChildren.slice(0, filteredChildren.length - overflowingTabCount);
    const filteredChildrenOverflowing = filteredChildren.slice(filteredChildren.length - overflowingTabCount);
    const overflowingTabProps = filteredChildrenOverflowing.map((child: React.ReactElement<TabProps>) => child.props);

    const defaultComponent = isNav && !component ? 'nav' : 'div';
    const Component: any = component !== undefined ? component : defaultComponent;
    const localActiveKey = defaultActiveKey !== undefined ? uncontrolledActiveKey : (initialActiveKey ?? activeKey);

    const isExpandedLocal = defaultIsExpanded !== undefined ? uncontrolledIsExpandedLocal : isExpanded;
    /*  Uncontrolled expandable tabs */
    const toggleTabs = (event: React.MouseEvent, newValue: boolean) => {
      if (isExpanded === undefined) {
        this.setState({ uncontrolledIsExpandedLocal: newValue });
      } else {
        onToggle(event, newValue);
      }
    };

    const hasOverflowTab = isOverflowHorizontal && overflowingTabCount > 0;
    const overflowObjectProps = typeof isOverflowHorizontal === 'object' ? { ...isOverflowHorizontal } : {};

    return (
      <SSRSafeIds prefix="pf-random-id-" ouiaComponentType={Tabs.displayName}>
        {(generatedId, generatedOuiaId) => {
          const uniqueId = id || generatedId;
          return (
            <TabsContextProvider
              value={{
                variant,
                mountOnEnter,
                unmountOnExit,
                localActiveKey,
                uniqueId,
                setAccentStyles: this.setAccentStyles,
                handleTabClick: (...args) => this.handleTabClick(...args),
                handleTabClose: onClose
              }}
            >
              <Component
                ref={isVertical ? undefined : this.setContainer}
                aria-label={ariaLabel}
                className={css(
                  styles.tabs,
                  styles.modifiers.animateCurrent,
                  isFilled && styles.modifiers.fill,
                  isSubtab && styles.modifiers.subtab,
                  isNav && styles.modifiers.nav,
                  isVertical && styles.modifiers.vertical,
                  isVertical && expandable && formatBreakpointMods(expandable, styles),
                  isVertical && expandable && isExpandedLocal && styles.modifiers.expanded,
                  isBox && styles.modifiers.box,
                  showScrollButtons && styles.modifiers.scrollable,
                  usePageInsets && styles.modifiers.pageInsets,
                  hasNoBorderBottom && styles.modifiers.noBorderBottom,
                  formatBreakpointMods(inset, styles),
                  variantStyle[variant],
                  hasOverflowTab && styles.modifiers.overflow,
                  isInitializingAccent && styles.modifiers.initializingAccent,
                  className
                )}
                {...getOUIAProps(Tabs.displayName, ouiaId !== undefined ? ouiaId : generatedOuiaId, ouiaSafe)}
                id={id && id}
                {...props}
                style={{
                  [linkAccentLength.name]: currentLinkAccentLength,
                  [linkAccentStart.name]: currentLinkAccentStart,
                  ...props.style
                }}
              >
                {expandable && isVertical && (
                  <GenerateId>
                    {(randomId) => (
                      <div className={css(styles.tabsToggle)}>
                        <div className={'pf-v6-c-tabs__toggle-button'}>
                          <Button
                            onClick={(event) => toggleTabs(event, !isExpandedLocal)}
                            variant="plain"
                            aria-label={toggleAriaLabel}
                            aria-expanded={isExpandedLocal}
                            id={`${randomId}-button`}
                            aria-labelledby={`${randomId}-text ${randomId}-button`}
                            icon={
                              <span className={css(styles.tabsToggleIcon)}>
                                <RhMicronsCaretDownIcon />
                              </span>
                            }
                          >
                            {toggleText && <span id={`${randomId}-text`}>{toggleText}</span>}
                          </Button>
                        </div>
                      </div>
                    )}
                  </GenerateId>
                )}
                {renderScrollButtons && (
                  <div className={css(styles.tabsScrollButton)}>
                    <Button
                      aria-label={backScrollAriaLabel || leftScrollAriaLabel}
                      onClick={this.scrollBack}
                      isDisabled={disableBackScrollButton}
                      aria-hidden={disableBackScrollButton}
                      ref={this.leftScrollButtonRef}
                      variant="plain"
                      icon={<RhMicronsCaretLeftIcon />}
                    />
                  </div>
                )}
                <ul
                  aria-label={tabListAriaLabel}
                  aria-labelledby={tabListAriaLabelledBy}
                  className={css(styles.tabsList)}
                  ref={this.tabList}
                  onScroll={this.handleScrollButtons}
                  role="tablist"
                >
                  {isOverflowHorizontal ? filteredChildrenWithoutOverflow : filteredChildren}
                  {hasOverflowTab && <OverflowTab overflowingTabs={overflowingTabProps} {...overflowObjectProps} />}
                </ul>
                {renderScrollButtons && (
                  <div className={css(styles.tabsScrollButton)}>
                    <Button
                      aria-label={forwardScrollAriaLabel || rightScrollAriaLabel}
                      onClick={this.scrollForward}
                      isDisabled={disableForwardScrollButton}
                      aria-hidden={disableForwardScrollButton}
                      variant="plain"
                      icon={<RhMicronsCaretRightIcon />}
                    />
                  </div>
                )}
                {onAdd !== undefined && (
                  <span className={css(styles.tabsAdd)}>
                    <Button
                      variant="plain"
                      aria-label={addButtonAriaLabel || 'Add tab'}
                      onClick={onAdd}
                      icon={<RhUiAddIcon />}
                      isDisabled={isAddButtonDisabled}
                    />
                  </span>
                )}
              </Component>
              {filteredChildren
                .filter(
                  (child) =>
                    child.props.children &&
                    !(unmountOnExit && child.props.eventKey !== localActiveKey) &&
                    !(mountOnEnter && shownKeys.indexOf(child.props.eventKey) === -1)
                )
                .map((child) => (
                  <TabContent
                    key={child.props.eventKey}
                    activeKey={localActiveKey}
                    child={child}
                    id={child.props.id || uniqueId}
                    ouiaId={child.props.ouiaId}
                  />
                ))}
            </TabsContextProvider>
          );
        }}
      </SSRSafeIds>
    );
  }
}

export { Tabs };
