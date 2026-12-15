import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { COLORS, SPACING } from '../../constants/theme';

/**
 * Small uppercase caption above a grouped list (e.g. "SIGN-IN DETAILS").
 *
 * @param {string}    title
 * @param {ReactNode} right - optional element on the right (e.g. a badge)
 */
const SectionHeader = ({ title, right, style }) => (
  <View style={[styles.row, style]}>
    <AppText variant="footnote" color={COLORS.textSecondary} style={styles.title}>
      {title}
    </AppText>
    {right}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.s16,
  },
  title: {
    flex: 1,
  },
});

export default memo(SectionHeader);
