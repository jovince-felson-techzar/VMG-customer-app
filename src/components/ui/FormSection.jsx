import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import GroupedList from './GroupedList';
import SectionHeader from './SectionHeader';
import { COLORS, SPACING } from '../../constants/theme';

/**
 * Form section: caption + grouped rows + optional helper note.
 *
 * @param {string} title - section caption (e.g. "ADDRESS")
 * @param {string} note  - optional helper text under the rows
 */
const FormSection = ({ title, note, children, style }) => (
  <View style={[styles.section, style]}>
    {title ? <SectionHeader title={title} /> : null}
    <GroupedList>{children}</GroupedList>
    {note ? (
      <AppText variant="footnote" color={COLORS.textSecondary} style={styles.note}>
        {note}
      </AppText>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  section: {
    gap: SPACING.md,
  },
  note: {
    paddingHorizontal: SPACING.s16,
  },
});

export default memo(FormSection);
