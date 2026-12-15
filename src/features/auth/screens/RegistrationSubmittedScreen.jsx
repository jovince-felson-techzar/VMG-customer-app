import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import GroupedList from '../../../components/ui/GroupedList';
import InfoRow from '../../../components/ui/InfoRow';
import SuccessBadge from '../../../components/ui/SuccessBadge';
import { COLORS, SIZES, SPACING } from '../../../constants/theme';
import { registrationStore } from '../registrationStore';
import { toOptionLabel } from '../registrationOptions';

const STATUS_LABELS = {
  PENDING_APPROVAL: 'Pending approval',
  ACTIVE: 'Active',
  REJECTED: 'Rejected',
  INACTIVE: 'Inactive',
};

/** Summary rows from the registered customer (POST /customers/register response). */
const buildSummary = customer => [
  { label: customer?.type === 'INDIVIDUAL' ? 'Name' : 'Business', value: customer?.displayName },
  { label: 'Billing cycle', value: toOptionLabel('billingCycles', customer?.billing?.billingCycle) },
  { label: 'Status', value: STATUS_LABELS[customer?.status] ?? customer?.status },
].filter(row => row.value);

/** Register – Submitted confirmation. */
const RegistrationSubmittedScreen = ({ navigation, route }) => {
  const summary = useMemo(() => buildSummary(route.params?.customer), [route.params?.customer]);

  // Registration is finished – free the form data.
  useEffect(() => {
    registrationStore.reset();
  }, []);

  return (
    <ScreenLayout
      contentStyle={styles.content}
      footer={
        <Button
          title="Back to sign in"
          onPress={() => navigation.popTo('Login')}
        />
      }
    >
      <SuccessBadge />
      <View style={styles.badgeSpacer} />
      <AppText
        variant="title1"
        style={styles.center}
        accessibilityRole="header"
      >
        Registration submitted
      </AppText>
      <AppText
        variant="body"
        color={COLORS.textSecondary}
        style={styles.center}
      >
        Our team will verify your company, billing and contact details. You will
        receive your Customer ID by email once your account is approved.
      </AppText>
      <GroupedList separators={false} style={styles.summary}>
        {summary.map(item => (
          <InfoRow
            key={item.label}
            label={item.label}
            value={item.value}
            style={styles.summaryRow}
          />
        ))}
      </GroupedList>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.s16,
    paddingHorizontal: SPACING.s32,
  },
  badgeSpacer: {
    height: SPACING.md,
  },
  center: {
    textAlign: 'center',
  },
  summary: {
    alignSelf: 'stretch',
  },
  summaryRow: {
    // fixed-height rows without vertical padding (Figma summary)
    height: SIZES.infoRowHeight,
    paddingVertical: SPACING.none,
  },
});

export default RegistrationSubmittedScreen;
