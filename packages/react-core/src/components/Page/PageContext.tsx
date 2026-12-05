import { createContext } from 'react';

import { getBreakpoint, getVerticalBreakpoint } from '../../helpers/util';

export interface PageContextProps {
  /** Flag indicating if the Page component is managing the sidebar open/close state */
  isManagedSidebar: boolean;
  /** Callback to toggle the managed sidebar open/close state */
  onSidebarToggle: () => void;
  /** Flag indicating if the sidebar is currently open */
  isSidebarOpen: boolean;
  /** Flag indicating if the page is being viewed at a mobile viewport */
  isMobile: boolean;
  /** Width of the page, used to determine the applied horizontal breakpoint modifier. Defaults to null until the page resize observer has measured the page. */
  width: number;
  /** Height of the page, used to determine the applied vertical breakpoint modifier. Defaults to null until the page resize observer has measured the page. */
  height: number;
  /** Function used to determine the horizontal breakpoint to apply based on the page width */
  getBreakpoint: (width: number | null) => 'default' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  /** Function used to determine the vertical breakpoint to apply based on the page height */
  getVerticalBreakpoint: (height: number | null) => 'default' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export const pageContextDefaults: PageContextProps = {
  isManagedSidebar: false,
  isSidebarOpen: false,
  onSidebarToggle: () => null,
  isMobile: false,
  width: null,
  height: null,
  getBreakpoint,
  getVerticalBreakpoint
};

export const PageContext = createContext<PageContextProps>(pageContextDefaults);

export const PageContextProvider = PageContext.Provider;
export const PageContextConsumer = PageContext.Consumer;
