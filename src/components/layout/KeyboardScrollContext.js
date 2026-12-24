import { createContext, useContext } from 'react';

const noop = () => {};

export const KeyboardScrollContext = createContext(noop);

export const useScrollToInput = () => useContext(KeyboardScrollContext);
