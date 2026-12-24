import React, { useCallback, useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import GroupedList from '../../../components/ui/GroupedList';
import LinkRow from '../../../components/ui/LinkRow';
import StatusChip from '../../../components/ui/StatusChip';
import Toggle from '../../../components/ui/Toggle';
import ProfileHeaderCard from '../components/ProfileHeaderCard';
import ProfileLoadState from '../components/ProfileLoadState';
import {
  contactsCount,
  customerIdText,
  initials,
  isCompany,
  podTurnaround,
  statusLabel,
  statusTone,
} from '../mockData';
import { toOptionLabel } from '../../auth/registrationOptions';
import { useCustomerProfile, useSignOut } from '../../auth/hooks';
import { orEmpty } from '../../../utils/format';
import { COLORS, SIZES, SPACING } from '../../../constants/theme';
import {
  ProfileAddressIcon,
  ProfileBillingIcon,
  ProfileCompanyIcon,
  ProfileContactsIcon,
  ProfileFaceIdIcon,
  ProfileNotificationsIcon,
  ProfilePasswordIcon,
  ProfilePodIcon,
  ProfileSignOutIcon,
} from '../../../assets/icons';

const companyMenu = profile => [
  {
    section: 'company',
    title: 'Company details',
    Icon: ProfileCompanyIcon,
    color: COLORS.primary,
    value: customerIdText(profile),
  },
  {
    section: 'address',
    title: 'Address & phone',
    Icon: ProfileAddressIcon,
    color: COLORS.success,
    value: orEmpty(profile.address?.city),
  },
  {
    section: 'billing',
    title: 'Billing & tax',
    Icon: ProfileBillingIcon,
    color: COLORS.warning,
    value: toOptionLabel('billingCycles', profile.billing?.billingCycle),
  },
  {
    section: 'pod',
    title: 'POD & mail settings',
    Icon: ProfilePodIcon,
    color: COLORS.indigo,
    value: podTurnaround(profile),
  },
  {
    section: 'contacts',
    title: 'Contacts',
    Icon: ProfileContactsIcon,
    color: COLORS.info,
    value: String(contactsCount(profile)),
  },
];

const individualMenu = profile => [
  {
    screen: 'ProfileDetails',
    title: 'Personal details',
    Icon: ProfileCompanyIcon,
    color: COLORS.primary,
    value: customerIdText(profile),
  },
];

const ProfileScreen = ({ navigation }) => {
  const { profile, error, refresh } = useCustomerProfile();
  const signOut = useSignOut();
  const [faceId, setFaceId] = useState(true);

  const confirmSignOut = useCallback(
    () =>
      Alert.alert(
        'Sign out?',
        'You will need to sign in again to use the app.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign out', style: 'destructive', onPress: () => signOut() },
        ],
      ),
    [signOut],
  );

  const company = isCompany(profile);
  const menu = profile
    ? company
      ? companyMenu(profile)
      : individualMenu(profile)
    : [];
  const subtitle = profile
    ? [
        profile.customerCode ? `Customer ID ${profile.customerCode}` : null,
        profile.address?.city,
      ]
        .filter(Boolean)
        .join(' · ')
    : '';

  return (
    <ScreenLayout
      inTabs
      backgroundColor={COLORS.fieldBackground}
      contentStyle={styles.content}
    >
      <AppText variant="largeTitle" accessibilityRole="header">
        Profile
      </AppText>

      {profile ? (
        <>
          <ProfileHeaderCard
            title={profile.displayName}
            subtitle={subtitle}
            initials={company ? undefined : initials(profile.displayName)}
          >
            <StatusChip
              label={statusLabel(profile)}
              tone={statusTone(profile)}
              style={styles.chip}
            />
          </ProfileHeaderCard>

          <GroupedList
            backgroundColor={COLORS.white}
            separatorInset={SIZES.contactSeparatorInset}
          >
            {menu.map(item => (
              <LinkRow
                key={item.title}
                squareIcon
                Icon={item.Icon}
                iconBackground={item.color}
                title={item.title}
                value={item.value}
                onPress={() =>
                  item.screen
                    ? navigation.navigate(item.screen)
                    : navigation.navigate('ProfileSection', {
                        section: item.section,
                      })
                }
              />
            ))}
          </GroupedList>
        </>
      ) : (
        <ProfileLoadState error={error} onRetry={refresh} />
      )}

      <GroupedList
        backgroundColor={COLORS.white}
        separatorInset={SIZES.contactSeparatorInset}
      >
        <LinkRow
          squareIcon
          Icon={ProfileNotificationsIcon}
          iconBackground={COLORS.danger}
          title="Notifications"
          onPress={() => navigation.navigate('Notifications')}
        />
        <LinkRow
          squareIcon
          Icon={ProfilePasswordIcon}
          iconBackground={COLORS.icon}
          title="Change password"
          onPress={() =>
            Alert.alert(
              'Change password',
              'A reset link will be sent to your registered email.',
            )
          }
        />
        <LinkRow
          squareIcon
          Icon={ProfileFaceIdIcon}
          iconBackground={COLORS.success}
          title="Sign in with Face ID"
          right={
            <Toggle
              value={faceId}
              onValueChange={setFaceId}
              onColor={COLORS.success}
              accessibilityLabel="Sign in with Face ID"
            />
          }
        />
      </GroupedList>

      <GroupedList backgroundColor={COLORS.white}>
        <LinkRow
          squareIcon
          destructive
          Icon={ProfileSignOutIcon}
          iconBackground={COLORS.danger}
          title="Sign out"
          onPress={confirmSignOut}
        />
      </GroupedList>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.xxl,
    paddingTop: SPACING.sm,
  },
  chip: {
    marginTop: SPACING.xxs,
  },
});

export default ProfileScreen;
