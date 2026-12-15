import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../ui/AppText';
import IconBox from '../ui/IconBox';
import { COLORS, ICON_SIZES, OPACITY, SIZES, SPACING } from '../../constants/theme';
import { BackIcon } from '../../assets/icons';

/**
 * iOS-style navigation bar (Figma "Nav Bar"): back button, centred
 * title and an optional right action.
 *
 * @param {string}   title
 * @param {string}   backLabel     - text next to the back chevron (default "Back")
 * @param {Function} onBack        - back pressed; hides the back button when missing
 * @param {string}   actionLabel   - optional right action text
 * @param {Function} onAction
 */
const NavBar = ({ title, backLabel = 'Back', onBack, actionLabel, onAction }) => (
  <View style={styles.bar}>
    <View style={styles.side}>
      {onBack ? (
        <Pressable
          onPress={onBack}
          hitSlop={SPACING.md}
          accessibilityRole="button"
          accessibilityLabel={backLabel}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <IconBox Icon={BackIcon} size={ICON_SIZES.nav} />
          <AppText variant="body" color={COLORS.primary} numberOfLines={1}>
            {backLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>

    <AppText variant="headline" numberOfLines={1} style={styles.title} accessibilityRole="header">
      {title}
    </AppText>

    <View style={[styles.side, styles.right]}>
      {actionLabel ? (
        <Pressable onPress={onAction} hitSlop={SPACING.md} accessibilityRole="button">
          <AppText variant="body" color={COLORS.primary}>
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  </View>
);

const styles = StyleSheet.create({
  bar: {
    height: SIZES.navBarHeight,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: SPACING.md,
    paddingRight: SPACING.s16,
  },
  side: {
    width: SIZES.navBarSideWidth,
    height: SIZES.navBarHeight,
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    justifyContent: 'flex-end',
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xxs,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
});

export default memo(NavBar);
