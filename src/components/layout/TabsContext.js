import { createContext, useContext } from 'react';

const noop = () => {};

/**
 * Provided by the main tab container (app/tabs.jsx).
 * Tab screens call `switchTab('trips')` to change the selected tab.
 */
export const TabsContext = createContext(noop);

export const useSwitchTab = () => useContext(TabsContext);
