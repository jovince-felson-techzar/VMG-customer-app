import React, { memo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  RADIUS,
  SIZES,
  SPACING,
} from '../../../constants/theme';

const logo = require('../../../assets/images/logo.png');

/**
 * White header card: company logo tile (or initials avatar), name and a
 * caption line, plus optional extra content (e.g. a status chip).
 *
 * @param {string}    title
 * @param {string}    subtitle
 * @param {string}    initials - show an initials avatar instead of the logo
 * @param {ReactNode} children - extra content under the subtitle
 */
const ProfileHeaderCard = ({ title, subtitle, initials, children }) => (
  <View style={styles.card}>
    {initials ? (
      <View style={styles.avatar}>
        <AppText variant="title3" color={COLORS.white}>
          {initials}
        </AppText>
      </View>
    ) : (
      <View style={styles.logoTile}>
        <Image source={logo} resizeMode="contain" style={styles.logo} />
      </View>
    )}
    <View style={styles.texts}>
      <AppText variant="headline">{title}</AppText>
      <AppText variant="footnote" color={COLORS.textSecondary}>
        {subtitle}
      </AppText>
      {children}
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xxl,
    padding: SPACING.s16,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.white,
  },
  avatar: {
    width: AVATAR_SIZES.lg,
    height: AVATAR_SIZES.lg,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoTile: {
    width: AVATAR_SIZES.logo,
    height: AVATAR_SIZES.logo,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.logoBorder,
    borderRadius: RADIUS.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  logo: {
    width: SIZES.companyLogo.width,
    height: SIZES.companyLogo.height,
  },
  texts: {
    flex: 1,
    gap: SPACING.xxxs,
  },
});

export default memo(ProfileHeaderCard);
