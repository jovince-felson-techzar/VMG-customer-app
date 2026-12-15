import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import IconCircle from '../../../components/ui/IconCircle';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SPACING,
} from '../../../constants/theme';
import { BookingRemoveIcon, BookingReorderIcon } from '../../../assets/icons';

/**
 * One stop on a trip route (Figma "Stop Row").
 * Pickups have a hollow numbered marker, drop-offs a filled one.
 *
 * @param {'pickup'|'dropoff'} type
 * @param {number}   number    - position within its pickups / drop-offs
 * @param {string}   address
 * @param {Function} onPress   - tap the row (change address)
 * @param {Function} onRemove  - shows the remove button when set
 * @param {Function} onReorder - shows the reorder handle when set
 */
const StopRow = ({ type, number, address, onPress, onRemove, onReorder }) => {
  const isDropOff = type === 'dropoff';
  const label = `${isDropOff ? 'Drop-off' : 'Pickup'} ${number}`;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityLabel={`${label}, ${address}`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={[styles.marker, isDropOff ? styles.markerFilled : styles.markerHollow]}>
        <AppText variant="caption2SemiBold" color={isDropOff ? COLORS.white : COLORS.primary}>
          {number}
        </AppText>
      </View>

      <View style={styles.texts}>
        <AppText variant="caption1" color={COLORS.textSecondary}>
          {label}
        </AppText>
        <AppText variant="body">{address}</AppText>
      </View>

      {onRemove ? (
        <Pressable
          onPress={onRemove}
          hitSlop={SPACING.sm}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${label}`}
        >
          <IconCircle
            Icon={BookingRemoveIcon}
            size={AVATAR_SIZES.remove}
            iconSize={ICON_SIZES.xs}
            backgroundColor={COLORS.divider}
          />
        </Pressable>
      ) : null}

      {onReorder ? (
        <Pressable
          onPress={onReorder}
          hitSlop={SPACING.sm}
          accessibilityRole="button"
          accessibilityLabel={`Move ${label} up`}
        >
          <IconBox Icon={BookingReorderIcon} size={ICON_SIZES.lg} />
        </Pressable>
      ) : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  marker: {
    width: AVATAR_SIZES.step,
    height: AVATAR_SIZES.step,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerHollow: {
    backgroundColor: COLORS.white,
    borderWidth: BORDER_WIDTH.thick,
    borderColor: COLORS.primary,
  },
  markerFilled: {
    backgroundColor: COLORS.primary,
  },
  texts: {
    flex: 1,
    gap: SPACING.xxs,
  },
});

export default memo(StopRow);
