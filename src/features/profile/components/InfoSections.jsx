import React, { Fragment, memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import GroupedList from '../../../components/ui/GroupedList';
import IconBox from '../../../components/ui/IconBox';
import InfoRow from '../../../components/ui/InfoRow';
import SectionHeader from '../../../components/ui/SectionHeader';
import { COLORS, ICON_SIZES, RADIUS, SPACING } from '../../../constants/theme';
import { ProfileLockIcon } from '../../../assets/icons';

const EMPTY_VALUE = '—';

/** "🔒 Set by VMG" pill next to a section title. */
export const SetByVmgBadge = memo(() => (
  <View style={styles.badge}>
    <IconBox Icon={ProfileLockIcon} size={ICON_SIZES.xxs} />
    <AppText variant="caption2SemiBold" color={COLORS.textSecondary}>
      Set by VMG
    </AppText>
  </View>
));

/**
 * Read-only profile sections: caption (+ "Set by VMG"), white rows and an
 * optional note under the rows.
 *
 * @param {Array} sections - [{ title, setByVmg, rows: [{ label, value }], note }]
 */
const InfoSections = ({ sections }) =>
  sections.map(section => (
    <Fragment key={section.title}>
      <SectionHeader
        title={section.title}
        right={section.setByVmg ? <SetByVmgBadge /> : null}
        style={styles.header}
      />
      <GroupedList backgroundColor={COLORS.white}>
        {section.rows.map(row => (
          <InfoRow
            key={row.label}
            label={row.label}
            value={row.value}
            valueColor={row.value === EMPTY_VALUE ? COLORS.placeholder : COLORS.textPrimary}
          />
        ))}
      </GroupedList>
      {section.note ? (
        <AppText variant="footnote" color={COLORS.textSecondary} style={styles.note}>
          {section.note}
        </AppText>
      ) : null}
    </Fragment>
  ));

const styles = StyleSheet.create({
  header: {
    paddingTop: SPACING.lg,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xxxs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.divider,
  },
  note: {
    paddingHorizontal: SPACING.s16,
  },
});

export default memo(InfoSections);
