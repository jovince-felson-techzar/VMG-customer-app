import React from 'react';
import { StyleSheet } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import InfoSections from '../components/InfoSections';
import ProfileHeaderCard from '../components/ProfileHeaderCard';
import ProfileLoadState from '../components/ProfileLoadState';
import {
  addressPhoneSections,
  billingTaxSections,
  companyDetailsSections,
  contactSections,
  individualSections,
  initials,
  isCompany,
} from '../mockData';
import { useCustomerProfile } from '../../auth/hooks';
import { COLORS, SPACING } from '../../../constants/theme';

/**
 * Read-only details of the signed-in customer.
 * Individual: personal details (Profile tab). Company: everything submitted
 * at registration (opened from the pending-approval home).
 */
const ProfileDetailsScreen = ({ navigation }) => {
  const { profile, error, refresh } = useCustomerProfile();
  const company = isCompany(profile);

  const sections = !profile
    ? []
    : company
      ? [
          ...companyDetailsSections(profile),
          ...addressPhoneSections(profile),
          ...billingTaxSections(profile).filter(section => !section.setByVmg),
          ...contactSections(profile),
        ]
      : individualSections(profile);

  return (
    <ScreenLayout
      backgroundColor={COLORS.fieldBackground}
      navBar={{
        title: company ? 'Submitted details' : 'Personal details',
        onBack: navigation.goBack,
      }}
      contentStyle={styles.content}
    >
      {profile ? (
        <>
          <ProfileHeaderCard
            initials={company ? undefined : initials(profile.displayName)}
            title={profile.displayName}
            subtitle={company ? 'Company customer' : 'Individual customer'}
          />
          <InfoSections sections={sections} />
          {company ? null : (
            <AppText variant="footnote" color={COLORS.textSecondary} style={styles.note}>
              Individual profiles have no billing & tax, POD settings or company contacts sections.
            </AppText>
          )}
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
  note: {
    paddingHorizontal: SPACING.s16,
    paddingTop: SPACING.sm,
  },
});

export default ProfileDetailsScreen;
