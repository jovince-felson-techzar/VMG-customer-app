import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import BottomSheet from './BottomSheet';
import IconCircle from './IconCircle';
import {
  AVATAR_SIZES,
  COLORS,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SHADOWS,
  SPACING,
} from '../../constants/theme';

/**
 * Bottom sheet with a title and a list of actions plus "Cancel"
 * (Figma "Route Actions · sheet").
 *
 * @param {boolean}  visible
 * @param {string}   title
 * @param {string}   subtitle
 * @param {Array}    actions  - [{ key, label, Icon, destructive, onPress }]
 * @param {Function} onClose  - called after the sheet has closed
 */
const ActionSheet = ({ visible, title, subtitle, actions = [], onClose }) => (
  <BottomSheet visible={visible} onClose={onClose} grabber style={styles.sheet}>
    {close => (
      <>
        <View style={styles.header}>
          <AppText variant="headline" accessibilityRole="header">
            {title}
          </AppText>
          {subtitle ? (
            <AppText variant="footnote" color={COLORS.textSecondary}>
              {subtitle}
            </AppText>
          ) : null}
        </View>

        {actions.map(action => (
          <Pressable
            key={action.key ?? action.label}
            onPress={() => close(action.onPress)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.action, pressed && styles.pressed]}
          >
            <IconCircle
              Icon={action.Icon}
              size={AVATAR_SIZES.iconMd}
              iconSize={ICON_SIZES.sm}
              backgroundColor={action.destructive ? COLORS.dangerTint : COLORS.primaryTint}
            />
            <AppText
              variant="body"
              color={action.destructive ? COLORS.danger : COLORS.textPrimary}
              style={styles.label}
            >
              {action.label}
            </AppText>
          </Pressable>
        ))}

        <Pressable
          onPress={() => close()}
          accessibilityRole="button"
          style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}
        >
          <AppText variant="headline" color={COLORS.primary}>
            Cancel
          </AppText>
        </Pressable>
      </>
    )}
  </BottomSheet>
);

const styles = StyleSheet.create({
  sheet: {
    paddingHorizontal: SPACING.s20,
    borderTopLeftRadius: RADIUS.xxxl,
    borderTopRightRadius: RADIUS.xxxl,
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.sheet,
  },
  header: {
    gap: SPACING.xxs,
    paddingTop: SPACING.s24,
    paddingBottom: SPACING.sm,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xxl,
    paddingVertical: SPACING.xl,
  },
  label: {
    flex: 1,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  cancel: {
    alignItems: 'center',
    marginTop: SPACING.xs,
    paddingVertical: SPACING.xxl,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.fieldBackground,
  },
});

export default memo(ActionSheet);
