import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { COLORS, SPACING } from '../../constants/theme';

const SectionHeader = ({ title, right, style }) => (
  <View style={[styles.row, style]}>
    <AppText
      variant="footnote"
      color={COLORS.textSecondary}
      style={styles.title}
    >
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
