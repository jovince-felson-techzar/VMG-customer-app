import { Dimensions, PixelRatio } from 'react-native';

/**
 * Responsive sizing helpers.
 * Sizes are written against a 375 x 812 base design (standard phone)
 * and scaled to the current device, so layouts look the same on
 * small, regular and large phones on both Android and iOS.
 */
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

const { width, height } = Dimensions.get('window');
// use the short/long side so values stay correct in landscape too
const SCREEN_WIDTH = Math.min(width, height);
const SCREEN_HEIGHT = Math.max(width, height);

const round = size => PixelRatio.roundToNearestPixel(size);

/** Scale by screen width – widths, horizontal padding/margins, icons. */
export const scale = size => round((SCREEN_WIDTH / BASE_WIDTH) * size);

/** Scale by screen height – heights, vertical padding/margins. */
export const verticalScale = size => round((SCREEN_HEIGHT / BASE_HEIGHT) * size);

/**
 * Softer scaling – font sizes, border radius.
 * factor 0 = no scaling, 1 = full width scaling.
 */
export const moderateScale = (size, factor = 0.5) =>
  round(size + (scale(size) - size) * factor);

/** Percentage of screen width, e.g. wp(50) = half the screen width. */
export const wp = percent => round((SCREEN_WIDTH * percent) / 100);

/** Percentage of screen height, e.g. hp(10) = 10% of the screen height. */
export const hp = percent => round((SCREEN_HEIGHT * percent) / 100);

export { SCREEN_WIDTH, SCREEN_HEIGHT };
