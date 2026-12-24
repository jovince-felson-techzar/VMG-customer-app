import React, { useCallback } from 'react';
import { Alert, Pressable, Share, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import GroupedList from '../../../components/ui/GroupedList';
import IconBox from '../../../components/ui/IconBox';
import IconCircle from '../../../components/ui/IconCircle';
import InfoRow from '../../../components/ui/InfoRow';
import LinkRow from '../../../components/ui/LinkRow';
import SectionHeader from '../../../components/ui/SectionHeader';
import StatusChip from '../../../components/ui/StatusChip';
import AmountCard from '../components/AmountCard';
import { BANK_DETAILS, getInvoice } from '../mockData';
import {
  AVATAR_SIZES,
  COLORS,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SPACING,
} from '../../../constants/theme';
import { InvoicesBankIcon, InvoicesCopyIcon } from '../../../assets/icons';

const InvoiceDetailScreen = ({ navigation, route }) => {
  const invoice = getInvoice(route.params?.invoiceId);

  const share = useCallback(
    () => Share.share({ message: `${invoice.id} · ${invoice.amount}` }),
    [invoice],
  );
  // Dummy until the clipboard / file APIs are added.
  const copyAccount = useCallback(
    () =>
      Alert.alert(
        'Account number',
        `${BANK_DETAILS.bank} · ${BANK_DETAILS.account}`,
      ),
    [],
  );
  const download = useCallback(
    () =>
      Alert.alert(
        'Download invoice',
        `${invoice.id}.pdf will be saved to your device.`,
      ),
    [invoice],
  );

  const rows = [
    { label: 'Billing period', value: invoice.billingPeriod },
    { label: 'Completed trips', value: String(invoice.trips) },
    { label: 'Subtotal', value: invoice.subtotal },
    { label: 'SST 6%', value: invoice.tax },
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
      footer={<Button title="Download invoice (PDF)" onPress={download} />}
    >
      <AmountCard>
        <StatusChip label={`Unpaid · due ${invoice.dueDate}`} tone="orange" />
        <View style={styles.spacer} />
        <AppText variant="largeTitle">{invoice.amount}</AppText>
        <AppText variant="footnote" color={COLORS.textSecondary}>
          {invoice.issued}
        </AppText>
      </AmountCard>

      <GroupedList backgroundColor={COLORS.white} style={styles.card}>
        {rows.map(row => (
          <InfoRow key={row.label} label={row.label} value={row.value} />
        ))}
      </GroupedList>

      <GroupedList backgroundColor={COLORS.white} style={styles.card}>
        <LinkRow
          title={`View ${invoice.trips} completed trips`}
          onPress={() =>
            navigation.popTo('MainTabs', { tab: 'trips', at: Date.now() })
          }
        />
      </GroupedList>

      <SectionHeader title="PAY BY BANK TRANSFER" />
      <View style={styles.bank}>
        <IconCircle
          Icon={InvoicesBankIcon}
          size={AVATAR_SIZES.sm}
          iconSize={ICON_SIZES.xl}
          backgroundColor={COLORS.primaryTint}
        />
        <View style={styles.bankTexts}>
          <AppText variant="subheadlineSemiBold">{BANK_DETAILS.name}</AppText>
          <AppText variant="footnote" color={COLORS.textSecondary}>
            {`${BANK_DETAILS.bank} · ${BANK_DETAILS.account}`}
          </AppText>
        </View>
        <Pressable
          onPress={copyAccount}
          hitSlop={SPACING.md}
          accessibilityRole="button"
          accessibilityLabel="Copy account number"
          style={({ pressed }) => pressed && styles.pressed}
        >
          <IconBox Icon={InvoicesCopyIcon} size={ICON_SIZES.xl} />
        </Pressable>
      </View>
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
  card: {
    borderRadius: RADIUS.xxl,
  },
  bank: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    paddingVertical: SPACING.xxl,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.white,
  },
  bankTexts: {
    flex: 1,
    gap: SPACING.xxs,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
});

export default InvoiceDetailScreen;
