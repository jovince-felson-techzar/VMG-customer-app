import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconCircle from '../../../components/ui/IconCircle';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  ICON_SIZES,
  RADIUS,
  SPACING,
  TONE_TINTS,
} from '../../../constants/theme';

/**
 * Selectable issue type tile ("What happened?").
 *
 * @param {object}   issue    - { label, Icon, tone }
 * @param {boolean}  selected
 * @param {Function} onPress
 */
const IssueTypeCard = ({ issue, selected, onPress }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="radio"
    accessibilityState={{ selected }}
    style={[styles.card, selected ? styles.selected : styles.unselected]}
  >
    <IconCircle
      Icon={issue.Icon}
      size={AVATAR_SIZES.iconLg}
      iconSize={ICON_SIZES.xl}
      backgroundColor={TONE_TINTS[issue.tone]}
    />
    <AppText variant="subheadlineSemiBold" color={selected ? COLORS.primary : COLORS.textPrimary}>
      {issue.label}
    </AppText>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: SPACING.lg,
    padding: SPACING.xxl - BORDER_WIDTH.thick,
    borderWidth: BORDER_WIDTH.thick,
    borderRadius: RADIUS.xl,
  },
  unselected: {
    borderColor: COLORS.fieldBackground,
    backgroundColor: COLORS.fieldBackground,
  },
  selected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryTint,
  },
});

export default memo(IssueTypeCard);
