import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import IconCircle from '../../../components/ui/IconCircle';
import StatusChip from '../../../components/ui/StatusChip';
import { getIssueType, TICKET_STATUS } from '../mockData';
import { AVATAR_SIZES, COLORS, ICON_SIZES, SPACING, TONE_TINTS } from '../../../constants/theme';
import { TripChevronIcon } from '../../../assets/icons';

/**
 * Ticket in the "My tickets" list: issue icon, title, summary, status.
 *
 * @param {object}   ticket - { id, type, status, summary }
 * @param {Function} onPress
 */
const TicketRow = ({ ticket, onPress }) => {
  const issue = getIssueType(ticket.type);
  const status = TICKET_STATUS[ticket.status];
  const title = `${ticket.id} · ${issue.label}`;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${status.label}`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <IconCircle
        Icon={issue.Icon}
        size={AVATAR_SIZES.sm}
        iconSize={ICON_SIZES.xl}
        backgroundColor={TONE_TINTS[issue.tone]}
      />
      <View style={styles.texts}>
        <AppText variant="subheadlineSemiBold">{title}</AppText>
        <AppText variant="footnote" color={COLORS.textSecondary}>
          {ticket.summary}
        </AppText>
        <StatusChip label={status.label} tone={status.tone} />
      </View>
      <IconBox Icon={TripChevronIcon} size={ICON_SIZES.lg} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    paddingVertical: SPACING.xl,
    backgroundColor: COLORS.white,
  },
  pressed: {
    backgroundColor: COLORS.fieldBackground,
  },
  texts: {
    flex: 1,
    gap: SPACING.xs,
  },
});

export default memo(TicketRow);
