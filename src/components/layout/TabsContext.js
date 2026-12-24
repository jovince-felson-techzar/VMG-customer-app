import { createContext, useContext } from 'react';

const noop = () => {};

export const TabsContext = createContext(noop);

export const useSwitchTab = () => useContext(TabsContext);
