import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import IconBox from './IconBox';
import IconCircle from './IconCircle';
import {
  AVATAR_SIZES,
  COLORS,
  ICON_SIZES,
  RADIUS,
  SPACING,
} from '../../constants/theme';
import { TripChevronIcon } from '../../assets/icons';

const LinkRow = ({
  Icon,
  title,
  subtitle,
  iconBackground = COLORS.white,
  squareIcon = false,
  value,
  destructive = false,
  right,
  onPress,
}) => (
  <Pressable
    onPress={onPress}
    disabled={!onPress}
    accessibilityRole="button"
    accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
    style={({ pressed }) => [styles.row, pressed && styles.pressed]}
  >
    {Icon && squareIcon ? (
      <View style={[styles.tile, { backgroundColor: iconBackground }]}>
        <IconBox Icon={Icon} size={ICON_SIZES.md} />
      </View>
    ) : null}
    {Icon && !squareIcon ? (
      <IconCircle
        Icon={Icon}
        size={AVATAR_SIZES.iconMd}
        backgroundColor={iconBackground}
      />
    ) : null}
    <View style={styles.texts}>
      <AppText
        variant="body"
        color={destructive ? COLORS.danger : COLORS.textPrimary}
      >
        {title}
      </AppText>
      {subtitle ? (
        <AppText variant="footnote" color={COLORS.textSecondary}>
          {subtitle}
        </AppText>
      ) : null}
    </View>
    {value ? (
      <AppText variant="body" color={COLORS.textTertiary} numberOfLines={1}>
        {value}
      </AppText>
    ) : null}
    {right ??
      (destructive ? null : (
        <IconBox Icon={TripChevronIcon} size={ICON_SIZES.lg} />
      ))}
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    paddingVertical: SPACING.xl,
  },
  pressed: {
    backgroundColor: COLORS.divider,
  },
  tile: {
    width: AVATAR_SIZES.tile,
    height: AVATAR_SIZES.tile,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: {
    flex: 1,
    gap: SPACING.xxs,
  },
});

export default memo(LinkRow);
