import { createContext, useContext } from 'react';

const noop = () => {};

/**
 * Provided by <ScreenLayout>. Inputs call `scrollToInput(ref)` on focus
 * so the field is scrolled into view above the keyboard.
 */
export const KeyboardScrollContext = createContext(noop);

export const useScrollToInput = () => useContext(KeyboardScrollContext);
