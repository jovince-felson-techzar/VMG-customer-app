import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  ICON_SIZES,
  RADIUS,
  SPACING,
} from '../../../constants/theme';
import { HomeLockIcon } from '../../../assets/icons';

/**
 * List of features that unlock after approval (greyed out, with a lock).
 *
 * @param {Array} items - [{ label, Icon }]
 */
const LockedFeatureList = ({ items }) => (
  <View style={styles.list}>
    {items.map((item, index) => (
      <View
        key={item.label}
        style={[styles.row, index < items.length - 1 && styles.rowDivider]}
        accessible
        accessibilityLabel={`${item.label}, locked`}
      >
        <View style={styles.tile}>
          <IconBox Icon={item.Icon} size={ICON_SIZES.md} />
        </View>
        <AppText variant="body" color={COLORS.textTertiary} style={styles.label}>
          {item.label}
        </AppText>
        <IconBox Icon={HomeLockIcon} size={ICON_SIZES.lg} />
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  list: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    paddingVertical: SPACING.lg,
  },
  rowDivider: {
    borderBottomWidth: BORDER_WIDTH.hairline,
    borderBottomColor: COLORS.separator,
  },
  tile: {
    width: AVATAR_SIZES.tile,
    height: AVATAR_SIZES.tile,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flex: 1,
  },
});

export default memo(LockedFeatureList);
