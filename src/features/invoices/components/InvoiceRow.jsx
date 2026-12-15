import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconCircle from '../../../components/ui/IconCircle';
import StatusChip from '../../../components/ui/StatusChip';
import { AVATAR_SIZES, COLORS, ICON_SIZES, SPACING } from '../../../constants/theme';
import { InvoicesInvoiceIcon } from '../../../assets/icons';

const STATUS_CHIPS = {
  unpaid: { label: 'Unpaid', tone: 'orange' },
  paid: { label: 'Paid', tone: 'green' },
};

/**
 * Invoice list row: icon, number, period · trips, amount and status.
 *
 * @param {object}   invoice - { id, period, trips, amount, status }
 * @param {Function} onPress
 */
const InvoiceRow = ({ invoice, onPress }) => {
  const chip = STATUS_CHIPS[invoice.status];
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${invoice.id}, ${invoice.amount}, ${chip.label}`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <IconCircle
        Icon={InvoicesInvoiceIcon}
        size={AVATAR_SIZES.sm}
        iconSize={ICON_SIZES.xl}
        backgroundColor={COLORS.primaryTint}
      />
      <View style={styles.texts}>
        <AppText variant="headline">{invoice.id}</AppText>
        <AppText variant="footnote" color={COLORS.textSecondary}>
          {`${invoice.period} · ${invoice.trips} trips`}
        </AppText>
      </View>
      <View style={styles.amount}>
        <AppText variant="subheadlineSemiBold">{invoice.amount}</AppText>
        <StatusChip label={chip.label} tone={chip.tone} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    paddingVertical: SPACING.xxl,
    backgroundColor: COLORS.white,
  },
  pressed: {
    backgroundColor: COLORS.fieldBackground,
  },
  texts: {
    flex: 1,
    gap: SPACING.xxs,
  },
  amount: {
    alignItems: 'flex-end',
    gap: SPACING.xs,
  },
});

export default memo(InvoiceRow);
