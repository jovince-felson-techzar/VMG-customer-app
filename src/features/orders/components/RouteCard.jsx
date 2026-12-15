import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import StopRow from './StopRow';
import { stopText } from '../bookingStore';
import {
  BORDER_WIDTH,
  COLORS,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SPACING,
} from '../../../constants/theme';
import { BookingAddSmallIcon, BookingMoreIcon } from '../../../assets/icons';

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

/** "2 pickups · 1 drop-off" */
export const routeSummary = route =>
  `${plural(route.pickups.length, 'pickup')} · ${plural(route.dropoffs.length, 'drop-off')}`;

/** "+ Add pickup point" link row. */
const AddStopRow = memo(({ label, onPress }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    style={({ pressed }) => [styles.addRow, pressed && styles.pressed]}
  >
    <View style={styles.addIcon}>
      <IconBox Icon={BookingAddSmallIcon} size={ICON_SIZES.xs} />
    </View>
    <AppText variant="subheadlineSemiBold" color={COLORS.primary}>
      {label}
    </AppText>
  </Pressable>
));

const GroupLabel = ({ title }) => (
  <AppText variant="caption2SemiBold" color={COLORS.textTertiary} style={styles.groupLabel}>
    {title}
  </AppText>
);

/**
 * One route of a booking: "Route N" badge, summary and its stops.
 *
 * Edit mode (New booking) – grouped pickups / drop-offs, add / remove
 * stops, "…" menu. Read mode (Review) – plain stop list with an "Edit" link.
 *
 * @param {number}   index        - 0-based route number
 * @param {object}   route        - { id, pickups: [place], dropoffs: [place] } (place: see bookingStore.js)
 * @param {boolean}  editable
 * @param {boolean}  reordering   - show reorder handles (Edit route stops)
 * @param {Function} onMore       - "…" pressed (edit mode)
 * @param {Function} onEdit       - "Edit" pressed (read mode)
 * @param {Function} onStopPress  - ({ kind, stopId }) change a stop's address
 * @param {Function} onAddStop    - (kind) add a stop
 * @param {Function} onRemoveStop - ({ kind, stopId })
 * @param {Function} onReorderStop- ({ kind, stopId })
 * @param {number}   maxStops     - max pickups / drop-offs per route; "Add …" hides at the limit
 */
const RouteCard = ({
  index,
  route,
  editable = false,
  reordering = false,
  onMore,
  onEdit,
  onStopPress,
  onAddStop,
  onRemoveStop,
  onReorderStop,
  maxStops = Infinity,
}) => {
  const canAdd = kind => route[kind].length < maxStops;
  const renderStops = kind =>
    route[kind].map((stop, stopIndex) => {
      const canRemove = editable && route[kind].length > 1;
      return (
        <StopRow
          key={stop.id}
          type={kind === 'dropoffs' ? 'dropoff' : 'pickup'}
          number={stopIndex + 1}
          address={stopText(stop)}
          onPress={editable ? () => onStopPress({ kind, stopId: stop.id }) : undefined}
          onRemove={canRemove ? () => onRemoveStop({ kind, stopId: stop.id }) : undefined}
          onReorder={
            reordering && route[kind].length > 1
              ? () => onReorderStop({ kind, stopId: stop.id })
              : undefined
          }
        />
      );
    });

  return (
    <View style={[styles.card, editable ? styles.cardEdit : styles.cardRead]}>
      <View style={[styles.header, editable ? styles.headerEdit : styles.headerRead]}>
        <View style={styles.badge}>
          <AppText variant="caption2SemiBold" color={COLORS.white}>
            {`Route ${index + 1}`}
          </AppText>
        </View>
        <AppText variant="footnote" color={COLORS.textSecondary} style={styles.summary}>
          {routeSummary(route)}
        </AppText>
        {editable ? (
          <Pressable
            onPress={onMore}
            hitSlop={SPACING.sm}
            accessibilityRole="button"
            accessibilityLabel={`Route ${index + 1} options`}
            style={({ pressed }) => [styles.more, pressed && styles.pressed]}
          >
            <IconBox Icon={BookingMoreIcon} size={ICON_SIZES.sm} />
          </Pressable>
        ) : (
          <Pressable onPress={onEdit} hitSlop={SPACING.md} accessibilityRole="button">
            <AppText variant="subheadlineSemiBold" color={COLORS.primary}>
              Edit
            </AppText>
          </Pressable>
        )}
      </View>

      {editable ? (
        <>
          <GroupLabel title="PICKUP POINTS" />
          {renderStops('pickups')}
          {canAdd('pickups') ? (
            <AddStopRow label="Add pickup point" onPress={() => onAddStop('pickups')} />
          ) : null}
          <View style={styles.divider} />
          <GroupLabel title="DROP-OFF POINTS" />
          {renderStops('dropoffs')}
          {canAdd('dropoffs') ? (
            <AddStopRow label="Add drop-off point" onPress={() => onAddStop('dropoffs')} />
          ) : null}
        </>
      ) : (
        <>
          {renderStops('pickups')}
          {renderStops('dropoffs')}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.xxl,
    overflow: 'hidden',
    backgroundColor: COLORS.fieldBackground,
  },
  cardEdit: {
    paddingBottom: SPACING.xs,
  },
  cardRead: {
    paddingBottom: SPACING.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingTop: SPACING.xl,
    paddingHorizontal: SPACING.s16,
  },
  headerEdit: {
    paddingBottom: SPACING.xs,
  },
  headerRead: {
    paddingBottom: SPACING.xxs,
  },
  badge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xxxs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
  },
  summary: {
    flex: 1,
  },
  more: {
    padding: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.white,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  groupLabel: {
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxs,
    paddingHorizontal: SPACING.s16,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.s16,
    paddingVertical: SPACING.lg,
  },
  addIcon: {
    padding: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryTint,
  },
  divider: {
    height: BORDER_WIDTH.thin,
    backgroundColor: COLORS.divider,
  },
});

export default memo(RouteCard);
