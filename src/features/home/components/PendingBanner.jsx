import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import { AVATAR_SIZES, COLORS, ICON_SIZES, RADIUS, SPACING } from '../../../constants/theme';
import { HomeClockIcon } from '../../../assets/icons';

const DEFAULT_MESSAGE =
  'Booking, trips and invoices unlock once VMG approves your account and assigns your Customer ID.';

/**
 * Orange "Account under review" banner.
 *
 * @param {string} submittedAt - e.g. "3 Dec 2026, 4:12 PM"
 * @param {string} title       - defaults to "Account under review"
 * @param {string} message     - text under the header
 */
const PendingBanner = ({ submittedAt, title = 'Account under review', message = DEFAULT_MESSAGE }) => (
  <View style={styles.banner}>
    <View style={styles.header}>
      <View style={styles.badge}>
        <IconBox Icon={HomeClockIcon} size={ICON_SIZES.xl} />
      </View>
      <View style={styles.texts}>
        <AppText variant="headline" color={COLORS.warningText}>
          {title}
        </AppText>
        <AppText variant="footnote" color={COLORS.warningText}>
          {`Submitted ${submittedAt}`}
        </AppText>
      </View>
    </View>
    <AppText variant="subheadline">{message}</AppText>
  </View>
);

const styles = StyleSheet.create({
  banner: {
    gap: SPACING.lg,
    padding: SPACING.s16,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.warningSurface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
  },
  badge: {
    width: AVATAR_SIZES.sm,
    height: AVATAR_SIZES.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.warningTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: {
    flex: 1,
    gap: SPACING.xxs,
  },
});

export default memo(PendingBanner);
