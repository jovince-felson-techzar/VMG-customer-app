import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const AppProviders = ({ children }) => (
  <SafeAreaProvider>{children}</SafeAreaProvider>
);

export default AppProviders;
