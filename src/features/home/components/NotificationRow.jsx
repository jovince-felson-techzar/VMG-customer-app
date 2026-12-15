import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconCircle from '../../../components/ui/IconCircle';
import {
  AVATAR_SIZES,
  COLORS,
  CONTROL_SIZES,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SPACING,
  TONE_TINTS,
} from '../../../constants/theme';

/**
 * One notification: tinted icon, title, time, unread dot and message.
 *
 * @param {object}   item    - { title, time, message, Icon, tone, unread }
 * @param {Function} onPress
 */
const NotificationRow = ({ item, onPress }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={`${item.unread ? 'Unread, ' : ''}${item.title}, ${item.message}`}
    style={({ pressed }) => [styles.row, pressed && styles.pressed]}
  >
    <IconCircle
      Icon={item.Icon}
      size={AVATAR_SIZES.sm}
      iconSize={ICON_SIZES.xl}
      backgroundColor={TONE_TINTS[item.tone]}
    />
    <View style={styles.body}>
      <View style={styles.top}>
        <AppText variant="headline" style={styles.title}>
          {item.title}
        </AppText>
        <AppText variant="footnote" color={COLORS.textTertiary}>
          {item.time}
        </AppText>
        {item.unread ? <View style={styles.unread} /> : null}
      </View>
      <AppText variant="subheadline" color={COLORS.textSecondary}>
        {item.message}
      </AppText>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.xl,
    paddingVertical: SPACING.xl,
    backgroundColor: COLORS.white,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  body: {
    flex: 1,
    gap: SPACING.xxs,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  title: {
    flex: 1,
  },
  unread: {
    width: CONTROL_SIZES.unreadDot,
    height: CONTROL_SIZES.unreadDot,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
  },
});

export default memo(NotificationRow);
