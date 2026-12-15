import React, { useCallback } from 'react';
import { Alert, StyleSheet } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import InfoSections from '../components/InfoSections';
import ProfileHeaderCard from '../components/ProfileHeaderCard';
import ProfileLoadState from '../components/ProfileLoadState';
import {
  addressPhoneSections,
  billingTaxSections,
  companyDetailsSections,
  contactSections,
  podMailSections,
} from '../mockData';
import { useCustomerProfile } from '../../auth/hooks';
import { COLORS, SPACING } from '../../../constants/theme';

/** Profile sections opened from the Profile tab (route param `section`). */
const SECTIONS = {
  company: { title: 'Company details', build: companyDetailsSections, showHeader: true },
  address: { title: 'Address & phone', build: addressPhoneSections },
  billing: { title: 'Billing & tax', build: billingTaxSections },
  pod: { title: 'POD & mail settings', build: podMailSections },
  contacts: { title: 'Contacts', build: contactSections },
};

/** Profile – read-only section of the signed-in company customer. */
const ProfileSectionScreen = ({ navigation, route }) => {
  const config = SECTIONS[route.params?.section] ?? SECTIONS.company;
  const { profile, error, refresh } = useCustomerProfile();

  // Dummy until the profile update API is connected.
  const edit = useCallback(
    () => Alert.alert(`Edit ${config.title.toLowerCase()}`, 'Changes are sent to VMG for approval.'),
    [config],
  );

  return (
    <ScreenLayout
      backgroundColor={COLORS.fieldBackground}
      navBar={{
        title: config.title,
        backLabel: 'Profile',
        onBack: navigation.goBack,
        actionLabel: 'Edit',
        onAction: edit,
      }}
      contentStyle={styles.content}
    >
      {profile ? (
        <>
          {config.showHeader ? (
            <ProfileHeaderCard title={profile.displayName} subtitle="Profile picture · tap Edit to replace" />
          ) : null}
          <InfoSections sections={config.build(profile)} />
        </>
      ) : (
        <ProfileLoadState error={error} onRetry={refresh} />
      )}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.lg,
    paddingTop: SPACING.md,
  },
});

export default ProfileSectionScreen;
