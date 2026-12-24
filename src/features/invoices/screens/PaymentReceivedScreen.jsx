import React, { useCallback } from 'react';
import { Alert, Share, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import GroupedList from '../../../components/ui/GroupedList';
import InfoRow from '../../../components/ui/InfoRow';
import SuccessBadge from '../../../components/ui/SuccessBadge';
import AmountCard from '../components/AmountCard';
import { getInvoice } from '../mockData';
import {
  AVATAR_SIZES,
  COLORS,
  ICON_SIZES,
  RADIUS,
  SPACING,
} from '../../../constants/theme';
import { InvoicesPaidCheckIcon } from '../../../assets/icons';

const PaymentReceivedScreen = ({ navigation, route }) => {
  const invoice = getInvoice(route.params?.invoiceId);

  const share = useCallback(
    () =>
      Share.share({
        message: `${invoice.id} · paid ${invoice.amount} on ${invoice.paidOn}`,
      }),
    [invoice],
  );
  // Dummy until the file API is connected.
  const download = useCallback(
    () =>
      Alert.alert(
        'Download receipt',
        `Receipt for ${invoice.id} will be saved to your device.`,
      ),
    [invoice],
  );

  const rows = [
    { label: 'Invoice', value: invoice.id },
    { label: 'Billing period', value: invoice.billingPeriod },
    { label: 'Trips billed', value: String(invoice.trips) },
    { label: 'Paid on', value: invoice.paidOn },
    { label: 'Method', value: invoice.method },
    { label: 'Reference', value: invoice.reference },
  ];

  return (
    <ScreenLayout
      backgroundColor={COLORS.fieldBackground}
      navBar={{
        title: invoice.id,
        backLabel: 'Invoices',
        onBack: navigation.goBack,
        actionLabel: 'Share',
        onAction: share,
      }}
      contentStyle={styles.content}
      footer={<Button title="Download receipt" onPress={download} />}
    >
      <AmountCard>
        <SuccessBadge
          size={AVATAR_SIZES.xl}
          iconSize={ICON_SIZES.badge}
          Icon={InvoicesPaidCheckIcon}
        />
        <View style={styles.spacer} />
        <AppText variant="title2">Payment received</AppText>
        <AppText variant="title1" color={COLORS.successText}>
          {invoice.amount}
        </AppText>
        <AppText
          variant="footnote"
          color={COLORS.textSecondary}
          style={styles.center}
        >
          {`VMG Finance confirmed your payment on ${invoice.paidOn}. Thank you.`}
        </AppText>
      </AmountCard>

      <GroupedList backgroundColor={COLORS.white} style={styles.card}>
        {rows.map(row => (
          <InfoRow key={row.label} label={row.label} value={row.value} />
        ))}
      </GroupedList>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s16,
    paddingTop: SPACING.md,
  },
  spacer: {
    height: SPACING.xs,
  },
  center: {
    textAlign: 'center',
  },
  card: {
    borderRadius: RADIUS.xxl,
  },
});

export default PaymentReceivedScreen;
