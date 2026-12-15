import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import IconBox from '../../../components/ui/IconBox';
import PendingBanner from '../components/PendingBanner';
import ApprovalSteps from '../components/ApprovalSteps';
import LockedFeatureList from '../components/LockedFeatureList';
import { refreshUser, useCustomer, useSignOut } from '../../auth/hooks';
import { formatDateTime, formatDayMonth } from '../../../utils/format';
import { COLORS, ICON_SIZES, SPACING } from '../../../constants/theme';
import {
  HomeInvoiceIcon,
  HomePhoneIcon,
  HomePlusIcon,
  HomeSupportIcon,
  HomeTruckIcon,
} from '../../../assets/icons';

/** Approval timeline for the signed-in customer's registration. */
const buildSteps = customer => {
  const rejected = customer?.status === 'REJECTED';
  return [
    { label: 'Registration submitted', meta: formatDayMonth(customer?.submittedAt), status: 'done' },
    {
      label: 'VMG review',
      meta: rejected ? `Rejected ${formatDayMonth(customer?.rejectedAt)}` : 'In progress',
      status: 'current',
    },
    { label: 'Approved · Customer ID assigned', status: 'todo' },
  ];
};

const LOCKED_FEATURES = [
  { label: 'Book a trip', Icon: HomePlusIcon },
  { label: 'Trips & live tracking', Icon: HomeTruckIcon },
  { label: 'Invoices & payments', Icon: HomeInvoiceIcon },
  { label: 'Support tickets', Icon: HomeSupportIcon },
];

/** Home – account pending approval (or rejected) for the signed-in customer. */
const PendingApprovalScreen = ({ navigation }) => {
  const customer = useCustomer();
  const signOut = useSignOut();
  const rejected = customer?.status === 'REJECTED';

  // Re-check the account: if VMG approved it meanwhile, open the main app.
  useEffect(() => {
    refreshUser()
      .then(user => {
        if (user?.customer?.canBook) {
          navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
        }
      })
      .catch(() => {});
  }, [navigation]);

  // Going back to Login signs the customer out, so no other account's data stays behind.
  useEffect(
    () =>
      navigation.addListener('beforeRemove', event => {
        if (['GO_BACK', 'POP'].includes(event.data.action.type)) {
          signOut({ navigate: false });
        }
      }),
    [navigation, signOut],
  );

  return (
  <ScreenLayout
    backgroundColor={COLORS.background}
    contentStyle={styles.content}
    footerTopPadding={SPACING.none}
    footerGap={SPACING.xl}
    footer={
      <>
        <Button
          variant="secondary"
          title="View submitted details"
          style={styles.outlineButton}
          onPress={() => navigation.navigate('ProfileDetails')}
        />
        <Pressable style={styles.callRow} hitSlop={SPACING.md} accessibilityRole="button">
          <IconBox Icon={HomePhoneIcon} size={ICON_SIZES.sm} />
          <AppText variant="subheadlineSemiBold" color={COLORS.primary}>
            Questions? Call VMG
          </AppText>
        </Pressable>
      </>
    }
  >
    <AppText variant="largeTitle" accessibilityRole="header">
      {customer?.displayName}
    </AppText>
    <PendingBanner
      submittedAt={formatDateTime(customer?.submittedAt)}
      {...(rejected && {
        title: 'Registration not approved',
        message: customer?.rejectionReason
          ? `Reason: ${customer.rejectionReason}`
          : 'Please contact VMG for details.',
      })}
    />
    <ApprovalSteps steps={buildSteps(customer)} />
    <AppText variant="title3">Available after approval</AppText>
    <LockedFeatureList items={LOCKED_FEATURES} />
    <View style={styles.spacer} />
  </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.xl,
    paddingTop: SPACING.sm,
  },
  outlineButton: {
    borderColor: COLORS.black,
  },
  callRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  spacer: {
    flex: 1,
  },
});

export default PendingApprovalScreen;
