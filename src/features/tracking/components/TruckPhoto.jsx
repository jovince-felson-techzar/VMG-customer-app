import React, { memo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import { COLORS, ICON_SIZES, RADIUS, SPACING } from '../../../constants/theme';
import { TripCameraIcon } from '../../../assets/icons';
import Ground from '../../../assets/images/photo-placeholder/ground.svg';
import Trailer from '../../../assets/images/photo-placeholder/trailer.svg';
import Cab from '../../../assets/images/photo-placeholder/cab.svg';
import CabWindow from '../../../assets/images/photo-placeholder/window.svg';
import Wheel from '../../../assets/images/photo-placeholder/wheel.svg';

/*
 * Placeholder truck scene from the design, shown until the driver's
 * photo is loaded from the API. Positions are % of the photo box.
 */
const SCENE = [
  { key: 'ground', Part: Ground, box: { top: '70%', right: '-25.75%', bottom: '0%', left: '-25.75%' } },
  { key: 'trailer', Part: Trailer, box: { top: '26.67%', right: '33.53%', bottom: '26.67%', left: '0.6%' } },
  { key: 'cab', Part: Cab, box: { top: '40%', right: '6.31%', bottom: '26.67%', left: '66.47%' } },
  { key: 'window', Part: CabWindow, box: { top: '45.33%', right: '15.09%', bottom: '42.67%', left: '71.74%' } },
  { key: 'wheel-1', Part: Wheel, box: { top: '66.67%', right: '78.76%', bottom: '17.33%', left: '10.7%' } },
  { key: 'wheel-2', Part: Wheel, box: { top: '66.67%', right: '43.63%', bottom: '17.33%', left: '45.83%' } },
  { key: 'wheel-3', Part: Wheel, box: { top: '66.67%', right: '12.89%', bottom: '17.33%', left: '76.57%' } },
];

const PlaceholderScene = () => (
  <>
    {SCENE.map(({ key, Part, box }) => (
      <View key={key} style={[styles.part, box]}>
        <Part width="100%" height="100%" preserveAspectRatio="none" />
      </View>
    ))}
    <AppText variant="footnoteSemiBold" color={COLORS.primary} style={styles.brand}>
      VMG
    </AppText>
  </>
);

/**
 * Proof photo (pickup / drop) with an optional timestamp badge.
 *
 * @param {object} source    - Image source from the API; placeholder scene when missing
 * @param {string} timestamp - text in the dark badge at the bottom-left
 * @param {number} height
 * @param {number} width     - omit to fill the parent width
 */
const TruckPhoto = ({ source, timestamp, height, width, style }) => (
  <View style={[styles.photo, { height, width }, style]}>
    {source ? <Image source={source} style={StyleSheet.absoluteFill} /> : <PlaceholderScene />}
    {timestamp ? (
      <View style={styles.badge}>
        <IconBox Icon={TripCameraIcon} size={ICON_SIZES.xs} />
        <AppText variant="caption1Medium" color={COLORS.white} numberOfLines={1}>
          {timestamp}
        </AppText>
      </View>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  photo: {
    overflow: 'hidden',
    borderRadius: RADIUS.xl,
    backgroundImage: `linear-gradient(150deg, ${COLORS.photoFrom} 0%, ${COLORS.photoTo} 71%)`,
  },
  part: {
    position: 'absolute',
  },
  brand: {
    position: 'absolute',
    top: '42.67%',
    left: '5.87%',
  },
  badge: {
    position: 'absolute',
    left: SPACING.lg,
    bottom: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.photoOverlay,
  },
});

export default memo(TruckPhoto);
