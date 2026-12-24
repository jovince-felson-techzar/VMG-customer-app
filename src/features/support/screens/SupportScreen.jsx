import React from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import GroupedList from '../../../components/ui/GroupedList';
import IconCircle from '../../../components/ui/IconCircle';
import LinkRow from '../../../components/ui/LinkRow';
import SectionHeader from '../../../components/ui/SectionHeader';
import TicketRow from '../components/TicketRow';
import { TICKETS, VMG_CONTACT } from '../mockData';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SIZES,
  SPACING,
  TONE_TINTS,
} from '../../../constants/theme';
import {
  SupportAlertIcon,
  SupportMailIcon,
  SupportPhoneIcon,
  SupportPlusIcon,
} from '../../../assets/icons';

const SupportScreen = ({ navigation }) => (
  <ScreenLayout
    inTabs
    backgroundColor={COLORS.background}
    contentStyle={styles.content}
  >
    <AppText variant="largeTitle" accessibilityRole="header">
      Support
    </AppText>

    <Pressable
      onPress={() => navigation.navigate('RaiseTicket')}
      accessibilityRole="button"
      style={({ pressed }) => [styles.raise, pressed && styles.pressed]}
    >
      <IconCircle
        Icon={SupportAlertIcon}
        size={AVATAR_SIZES.driver}
        iconSize={ICON_SIZES.ticket}
        backgroundColor={TONE_TINTS.red}
      />
      <View style={styles.raiseTexts}>
        <AppText variant="headline">Report a trip issue</AppText>
        <AppText variant="footnote" color={COLORS.textSecondary}>
          Breakdown, emergency, fragile or missing goods. A person in charge
          responds right away.
        </AppText>
      </View>
      <IconCircle
        Icon={SupportPlusIcon}
        size={AVATAR_SIZES.iconSm}
        backgroundColor={COLORS.primary}
      />
    </Pressable>

    <SectionHeader title="MY TICKETS" />
    {TICKETS.length ? (
      <GroupedList
        backgroundColor={COLORS.white}
        separatorInset={SIZES.invoiceSeparatorInset}
        style={styles.card}
      >
        {TICKETS.map(ticket => (
          <TicketRow
            key={ticket.id}
            ticket={ticket}
            onPress={() =>
              navigation.navigate('TicketDetail', { ticketId: ticket.id })
            }
          />
        ))}
      </GroupedList>
    ) : (
      <AppText
        variant="subheadline"
        color={COLORS.textSecondary}
        style={styles.empty}
      >
        No tickets yet. Issues you report will appear here.
      </AppText>
    )}

    <SectionHeader title="CONTACT VMG" />
    <GroupedList
      backgroundColor={COLORS.white}
      separatorInset={SIZES.contactSeparatorInset}
    >
      <LinkRow
        squareIcon
        Icon={SupportPhoneIcon}
        iconBackground={COLORS.success}
        title="Call operations"
        subtitle={VMG_CONTACT.phone}
        onPress={() =>
          Linking.openURL(`tel:${VMG_CONTACT.phone.replace(/[^\d+]/g, '')}`)
        }
      />
      <LinkRow
        squareIcon
        Icon={SupportMailIcon}
        iconBackground={COLORS.info}
        title="Email support"
        subtitle={VMG_CONTACT.email}
        onPress={() => Linking.openURL(`mailto:${VMG_CONTACT.email}`)}
      />
    </GroupedList>
  </ScreenLayout>
);

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s16,
    paddingTop: SPACING.sm,
  },
  raise: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xxl,
    padding: SPACING.s16,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.white,
  },
  pressed: {
    opacity: OPACITY.dimmed,
  },
  raiseTexts: {
    flex: 1,
    gap: SPACING.xxs,
  },
  card: {
    borderRadius: RADIUS.xxl,
  },
  empty: {
    textAlign: 'center',
  },
});

export default SupportScreen;
