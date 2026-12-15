import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import CustomerTypeCard from '../components/CustomerTypeCard';
import { loadRegistrationOptions } from '../registrationOptions';
import { COLORS, SPACING } from '../../../constants/theme';
import {
  RegisterBuildingIcon,
  RegisterBuildingSelectedIcon,
  RegisterPersonIcon,
  RegisterPersonSelectedIcon,
} from '../../../assets/icons';

const CUSTOMER_TYPES = {
  company: {
    title: 'Company',
    description: 'Businesses sending freight regularly',
    features: [
      'Company registration, SST and TIN',
      'Credit terms and monthly or weekly billing',
      'Operation, finance and POD contacts',
    ],
    Icon: RegisterBuildingIcon,
    SelectedIcon: RegisterBuildingSelectedIcon,
    button: 'Continue as Company',
    nextScreen: 'CompanyProfile',
  },
  individual: {
    title: 'Individual',
    description: 'Personal or one-off shipments',
    features: ['Your name, mobile and email', 'Pickup address', 'Pay per trip'],
    Icon: RegisterPersonIcon,
    SelectedIcon: RegisterPersonSelectedIcon,
    button: 'Continue as Individual',
    nextScreen: 'IndividualDetails',
  },
};

const CUSTOMER_TYPE_ENTRIES = Object.entries(CUSTOMER_TYPES);

/** Register 0 – choose Company or Individual. */
const CustomerTypeScreen = ({ navigation }) => {
  const [selectedType, setSelectedType] = useState('company');
  const selected = CUSTOMER_TYPES[selectedType];

  // Fetch the dropdown lists (currency, state …) while the user picks a type.
  useEffect(() => {
    loadRegistrationOptions();
  }, []);

  const navBar = useMemo(
    () => ({ title: 'Create account', backLabel: 'Sign in', onBack: navigation.goBack }),
    [navigation],
  );
  const handleContinue = useCallback(
    () => navigation.navigate(CUSTOMER_TYPES[selectedType].nextScreen),
    [navigation, selectedType],
  );

  return (
    <ScreenLayout
      navBar={navBar}
      contentStyle={styles.content}
      footerGap={SPACING.xl}
      footer={<Button title={selected.button} onPress={handleContinue} />}
    >
      <AppText variant="title1" accessibilityRole="header">
        How will you use VMG?
      </AppText>
      <AppText variant="subheadline" color={COLORS.textSecondary}>
        Choose your customer type. The registration form shows only the fields that apply to you.
      </AppText>

      {CUSTOMER_TYPE_ENTRIES.map(([type, config]) => (
        <CustomerTypeCard
          key={type}
          title={config.title}
          description={config.description}
          features={config.features}
          Icon={config.Icon}
          SelectedIcon={config.SelectedIcon}
          value={type}
          selected={selectedType === type}
          onSelect={setSelectedType}
        />
      ))}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s16,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.s24,
  },
});

export default CustomerTypeScreen;
