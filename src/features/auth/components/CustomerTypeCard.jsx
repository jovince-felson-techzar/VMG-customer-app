import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  CONTROL_SIZES,
  ICON_SIZES,
  RADIUS,
  SPACING,
} from '../../../constants/theme';
import { RegisterCheckIcon, RegisterCheckSelectedIcon } from '../../../assets/icons';

/**
 * Selectable customer-type card (Company / Individual) with a radio
 * indicator and a list of what the registration includes.
 *
 * @param {string}    title
 * @param {string}    description
 * @param {string[]}  features
 * @param {Component} Icon / SelectedIcon - avatar glyphs (grey / white)
 * @param {string}    value    - passed to onSelect
 * @param {boolean}   selected
 * @param {Function}  onSelect - called with `value`
 */
const CustomerTypeCard = ({
  title,
  description,
  features,
  Icon,
  SelectedIcon,
  value,
  selected,
  onSelect,
}) => (
  <Pressable
    onPress={() => onSelect(value)}
    accessibilityRole="radio"
    accessibilityState={{ checked: selected }}
    accessibilityLabel={`${title}. ${description}`}
    style={[styles.card, selected ? styles.cardSelected : styles.cardDefault]}
  >
    <View style={styles.header}>
      <View style={[styles.avatar, selected ? styles.avatarSelected : styles.avatarDefault]}>
        <IconBox Icon={selected ? SelectedIcon : Icon} size={ICON_SIZES.default} />
      </View>
      <View style={styles.texts}>
        <AppText variant="headline" color={selected ? COLORS.primary : COLORS.textPrimary}>
          {title}
        </AppText>
        <AppText variant="footnote" color={COLORS.textSecondary}>
          {description}
        </AppText>
      </View>
      <View style={[styles.radio, selected ? styles.radioSelected : styles.radioDefault]} />
    </View>

    {features.map(feature => (
      <View key={feature} style={styles.feature}>
        <IconBox Icon={selected ? RegisterCheckSelectedIcon : RegisterCheckIcon} size={ICON_SIZES.xs} />
        <AppText variant="footnote" color={COLORS.textBody} style={styles.featureText}>
          {feature}
        </AppText>
      </View>
    ))}
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    gap: SPACING.lg,
    borderRadius: RADIUS.xxl,
  },
  // Figma strokes are drawn inside – keep the content 16 dp from the outer edge
  cardSelected: {
    backgroundColor: COLORS.primaryTint,
    borderColor: COLORS.primary,
    borderWidth: BORDER_WIDTH.thick,
    padding: SPACING.s16 - BORDER_WIDTH.thick,
  },
  cardDefault: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.divider,
    borderWidth: BORDER_WIDTH.thin,
    padding: SPACING.s16 - BORDER_WIDTH.thin,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
  },
  avatar: {
    width: AVATAR_SIZES.md,
    height: AVATAR_SIZES.md,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarSelected: {
    backgroundColor: COLORS.primary,
  },
  avatarDefault: {
    backgroundColor: COLORS.fieldBackground,
  },
  texts: {
    flex: 1,
    gap: SPACING.xxs,
  },
  radio: {
    width: CONTROL_SIZES.radio,
    height: CONTROL_SIZES.radio,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.white,
  },
  radioSelected: {
    borderWidth: BORDER_WIDTH.radioSelected,
    borderColor: COLORS.primary,
  },
  radioDefault: {
    borderWidth: BORDER_WIDTH.regular,
    borderColor: COLORS.radioBorder,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingLeft: AVATAR_SIZES.md + SPACING.xl, // align with the title
  },
  featureText: {
    flex: 1,
  },
});

export default memo(CustomerTypeCard);
