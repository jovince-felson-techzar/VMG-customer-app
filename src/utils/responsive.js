import { Dimensions, PixelRatio } from 'react-native';

const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

const { width, height } = Dimensions.get('window');
const SCREEN_WIDTH = Math.min(width, height);
const SCREEN_HEIGHT = Math.max(width, height);

const round = size => PixelRatio.roundToNearestPixel(size);

export const scale = size => round((SCREEN_WIDTH / BASE_WIDTH) * size);

export const verticalScale = size =>
  round((SCREEN_HEIGHT / BASE_HEIGHT) * size);

export const moderateScale = (size, factor = 0.5) =>
  round(size + (scale(size) - size) * factor);

export const wp = percent => round((SCREEN_WIDTH * percent) / 100);

export const hp = percent => round((SCREEN_HEIGHT * percent) / 100);

export { SCREEN_WIDTH, SCREEN_HEIGHT };
