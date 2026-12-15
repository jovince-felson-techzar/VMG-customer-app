import React from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import SectionHeader from '../../../components/ui/SectionHeader';
import StatusChip from '../../../components/ui/StatusChip';
import Timeline from '../../../components/ui/Timeline';
import PersonCard from '../../tracking/components/PersonCard';
import { getIssueType, getTicket, TICKET_STATUS } from '../mockData';
import { COLORS, CONTROL_SIZES, RADIUS, SPACING } from '../../../constants/theme';
import { TripStepCheckIcon } from '../../../assets/icons';

/** Support – ticket detail (missing goods, truck breakdown, …). */
const TicketDetailScreen = ({ navigation, route }) => {
  const ticket = getTicket(route.params?.ticketId);
  const issue = getIssueType(ticket.type);
  const status = TICKET_STATUS[ticket.status];
  const isOpen = ticket.status !== 'resolved';

  return (
    <ScreenLayout
      navBar={{ title: ticket.id, backLabel: 'Support', onBack: navigation.goBack }}
      contentStyle={styles.content}
      footer={
        isOpen ? (
          <Button
            variant="secondary"
            title="Reply to PIC"
            onPress={() => Linking.openURL(`sms:${ticket.pic.phone.replace(/[^\d+]/g, '')}`)}
          />
        ) : null
      }
    >
      <View style={styles.header}>
        <StatusChip label={status.label} tone={status.tone} />
        <AppText variant="title1" accessibilityRole="header">
          {issue.label}
        </AppText>
        <AppText variant="subheadline" color={COLORS.textSecondary}>
          {ticket.subtitle}
        </AppText>
      </View>

      {ticket.replacement ? (
        <>
          <SectionHeader title="NEW TRUCK & DRIVER" />
          <PersonCard
            person={ticket.replacement.driver}
            avatarTone="green"
            details={[
              { label: 'New truck', value: ticket.replacement.newTruck },
              {
                label: 'Previous truck',
                value: ticket.replacement.previousTruck,
                color: COLORS.textTertiary,
              },
            ]}
          />
        </>
      ) : null}

      <SectionHeader title="PERSON IN CHARGE" />
      <PersonCard person={ticket.pic} />

      {ticket.update ? (
        <View style={styles.update}>
          <AppText variant="caption1Medium" color={COLORS.primary}>
            {ticket.update.title}
          </AppText>
          <AppText variant="subheadline">{ticket.update.message}</AppText>
        </View>
      ) : null}

      <Timeline
        steps={ticket.timeline}
        lineHeight={CONTROL_SIZES.tripTimelineLine}
        CheckIcon={TripStepCheckIcon}
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s16,
    paddingTop: SPACING.md,
  },
  header: {
    gap: SPACING.sm,
  },
  update: {
    gap: SPACING.sm,
    padding: SPACING.xxl,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.primaryTint,
  },
});

export default TicketDetailScreen;
