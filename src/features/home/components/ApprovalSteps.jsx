import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Timeline from '../../../components/ui/Timeline';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '../../../constants/theme';

/**
 * Approval timeline in a bordered card (pending-approval home).
 *
 * @param {Array} steps - [{ label, meta, status: 'done'|'current'|'todo' }]
 */
const ApprovalSteps = ({ steps }) => (
  <View style={styles.card}>
    <Timeline steps={steps} />
  </View>
);

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: SPACING.s16 - BORDER_WIDTH.thin,
    paddingVertical: SPACING.xl - BORDER_WIDTH.thin,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.divider,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.white,
  },
});

export default memo(ApprovalSteps);
