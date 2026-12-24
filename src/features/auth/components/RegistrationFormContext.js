import { createContext, useContext } from 'react';

export const RegistrationFormContext = createContext(null);

export const useRegistrationForm = () => useContext(RegistrationFormContext);
