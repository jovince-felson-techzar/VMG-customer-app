import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { COLORS, SPACING } from '../../constants/theme';

/**
 * Section title with an optional link on the right (e.g. "Active trip · See all").
 *
 * @param {string}   title
 * @param {string}   actionLabel
 * @param {Function} onAction
 */
const SectionTitle = ({ title, actionLabel, onAction, style }) => (
  <View style={[styles.row, style]}>
    <AppText variant="title3" accessibilityRole="header" style={styles.title}>
      {title}
    </AppText>
    {actionLabel ? (
      <Pressable onPress={onAction} hitSlop={SPACING.md} accessibilityRole="button">
        <AppText variant="subheadlineMedium" color={COLORS.primary}>
          {actionLabel}
        </AppText>
      </Pressable>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  title: {
    flex: 1,
  },
});

export default memo(SectionTitle);
