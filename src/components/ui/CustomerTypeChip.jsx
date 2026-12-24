import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import IconBox from './IconBox';
import { COLORS, ICON_SIZES, RADIUS, SPACING } from '../../constants/theme';
import {
  RegisterBuildingChipIcon,
  RegisterPersonChipIcon,
} from '../../assets/icons';

const TYPES = {
  company: { Icon: RegisterBuildingChipIcon, label: 'Company customer' },
  individual: { Icon: RegisterPersonChipIcon, label: 'Individual customer' },
};

const CustomerTypeChip = ({ type, onChange, style }) => {
  const { Icon, label } = TYPES[type];

  return (
    <View style={[styles.chip, style]}>
      <IconBox Icon={Icon} size={ICON_SIZES.sm} />
      <AppText variant="footnoteSemiBold" color={COLORS.primary}>
        {label}
      </AppText>
      <Pressable
        onPress={onChange}
        hitSlop={SPACING.lg}
        accessibilityRole="button"
      >
        <AppText variant="footnoteSemiBold" color={COLORS.primaryMuted}>
          Change
        </AppText>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryTint,
  },
});

export default memo(CustomerTypeChip);
