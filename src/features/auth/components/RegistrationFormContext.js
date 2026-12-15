import { createContext, useContext } from 'react';

/**
 * Shared helpers for the rows of one registration step
 * (provided by <RegistrationStep>):
 *   registerInput(key, ref) – keep a ref to each text input
 *   focusNext(key)          – keyboard "next" → focus the following input
 *   isLastInput(key)        – last input shows "done"
 *   openSelect(field)       – open the option sheet for a select row
 */
export const RegistrationFormContext = createContext(null);

export const useRegistrationForm = () => useContext(RegistrationFormContext);
