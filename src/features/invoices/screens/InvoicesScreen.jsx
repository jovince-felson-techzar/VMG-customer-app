import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import GradientCard from '../../../components/ui/GradientCard';
import GroupedList from '../../../components/ui/GroupedList';
import IconCircle from '../../../components/ui/IconCircle';
import SearchField from '../../../components/ui/SearchField';
import SegmentedControl from '../../../components/ui/SegmentedControl';
import InvoiceRow from '../components/InvoiceRow';
import { INVOICE_FILTERS, INVOICES } from '../mockData';
import { useCustomerProfile } from '../../auth/hooks';
import { toOptionLabel } from '../../auth/registrationOptions';
import {
  AVATAR_SIZES,
  COLORS,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SIZES,
  SPACING,
} from '../../../constants/theme';
import { InvoicesSearchIcon } from '../../../assets/icons';

const InvoicesScreen = ({ navigation }) => {
  const [filter, setFilter] = useState(INVOICE_FILTERS[0]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { profile } = useCustomerProfile();

  const unpaid = INVOICES.filter(invoice => invoice.status === 'unpaid');
  const outstanding = `RM ${unpaid
    .reduce((sum, invoice) => sum + (invoice.total ?? 0), 0)
    .toFixed(2)}`;
  const creditDays = Number(profile?.billing?.creditTermsDays) || 0;
  const billingNote = profile?.billing?.billingCycle
    ? `${toOptionLabel(
        'billingCycles',
        profile.billing.billingCycle,
      )} billing, ${creditDays ? `${creditDays} days credit` : 'no credit'}`
    : null;
  const outstandingNote = [
    unpaid.length ? `${unpaid.length} unpaid` : 'No unpaid invoices',
    billingNote,
  ]
    .filter(Boolean)
    .join(' · ');

  const invoices = useMemo(() => {
    const text = query.trim().toLowerCase();
    return INVOICES.filter(
      invoice => filter === 'All' || invoice.status === filter.toLowerCase(),
    ).filter(
      invoice =>
        !text || `${invoice.id} ${invoice.period}`.toLowerCase().includes(text),
    );
  }, [filter, query]);

  const openInvoice = invoice =>
    navigation.navigate(
      invoice.status === 'paid' ? 'PaymentReceived' : 'InvoiceDetail',
      {
        invoiceId: invoice.id,
      },
    );

  return (
    <ScreenLayout
      inTabs
      backgroundColor={COLORS.background}
      contentStyle={styles.content}
    >
      <View style={styles.titleRow}>
        <AppText variant="largeTitle" accessibilityRole="header">
          Invoices
        </AppText>
        <Pressable
          onPress={() => setSearchOpen(open => !open)}
          hitSlop={SPACING.xs}
          accessibilityRole="button"
          accessibilityLabel="Search invoices"
          style={({ pressed }) => pressed && styles.pressed}
        >
          <IconCircle
            Icon={InvoicesSearchIcon}
            size={AVATAR_SIZES.sm}
            iconSize={ICON_SIZES.xl}
            backgroundColor={COLORS.fill}
          />
        </Pressable>
      </View>

      {searchOpen ? (
        <SearchField
          value={query}
          onChangeText={setQuery}
          placeholder="Search invoice number or month"
        />
      ) : null}

      <GradientCard style={styles.outstanding}>
        <AppText variant="subheadline" color={COLORS.onPrimaryMuted}>
          Outstanding balance
        </AppText>
        <AppText variant="largeTitle" color={COLORS.white}>
          {outstanding}
        </AppText>
        <AppText variant="footnote" color={COLORS.onPrimaryMuted}>
          {outstandingNote}
        </AppText>
      </GradientCard>

      <SegmentedControl
        options={INVOICE_FILTERS}
        value={filter}
        onChange={setFilter}
      />

      {invoices.length ? (
        <GroupedList
          backgroundColor={COLORS.white}
          separatorInset={SIZES.invoiceSeparatorInset}
          style={styles.list}
        >
          {invoices.map(invoice => (
            <InvoiceRow
              key={invoice.id}
              invoice={invoice}
              onPress={() => openInvoice(invoice)}
            />
          ))}
        </GroupedList>
      ) : (
        <AppText
          variant="subheadline"
          color={COLORS.textSecondary}
          style={styles.empty}
        >
          {INVOICES.length
            ? 'No invoices found'
            : 'No invoices yet. Invoices for your trips will appear here.'}
        </AppText>
      )}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s16,
    paddingTop: SPACING.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  outstanding: {
    gap: SPACING.xs,
  },
  list: {
    borderRadius: RADIUS.xxl,
  },
  empty: {
    textAlign: 'center',
    paddingTop: SPACING.s24,
  },
});

export default InvoicesScreen;
