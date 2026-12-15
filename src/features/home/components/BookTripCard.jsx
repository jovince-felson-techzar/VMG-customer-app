import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import AppText from '../../../components/ui/AppText';
import GradientCard from '../../../components/ui/GradientCard';
import IconBox from '../../../components/ui/IconBox';
import { COLORS, ICON_SIZES, OPACITY, RADIUS, SPACING } from '../../../constants/theme';
import { HomeBookPlusIcon } from '../../../assets/icons';

/**
 * "Need a truck?" call-to-action card on Home (Figma "Book CTA").
 *
 * @param {Function} onBook - "Book a trip" pressed
 */
const BookTripCard = ({ onBook }) => (
  <GradientCard glow style={styles.card}>
    <AppText variant="title2" color={COLORS.white}>
      Need a truck?
    </AppText>
    <AppText variant="subheadline" color={COLORS.onPrimaryMuted}>
      Book a trip in under a minute. Our planner confirms the price and assigns a driver.
    </AppText>
    <Pressable
      onPress={onBook}
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <IconBox Icon={HomeBookPlusIcon} size={ICON_SIZES.lg} />
      <AppText variant="headline" color={COLORS.primary}>
        Book a trip
      </AppText>
    </Pressable>
  </GradientCard>
);

const styles = StyleSheet.create({
  card: {
    gap: SPACING.xxl,
  },
  button: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.s16,
    paddingVertical: SPACING.xl,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.white,
  },
  pressed: {
    opacity: OPACITY.dimmed,
  },
});

export default memo(BookTripCard);
