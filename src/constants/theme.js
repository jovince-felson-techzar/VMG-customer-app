/**
 * ─────────────────────────────────────────────────────────────
 *  DESIGN TOKENS – single import point for all styling values.
 *
 *    import { COLORS, SPACING, ICON_SIZES } from '../constants/theme';
 *
 *  colors.js     – colour palette
 *  fonts.js      – font families and text styles
 *  spacing.js    – spacing, radius, border widths, shadows
 *  sizes.js      – icon, avatar, control and component sizes, opacity
 *  animation.js  – animation timings
 *
 *  Never hard-code these values in components or screens.
 * ─────────────────────────────────────────────────────────────
 */
export { COLORS, TONE_TINTS } from './colors';
export { FONTS, TYPOGRAPHY, INPUT_TEXT, TEXT_FIT } from './fonts';
export { SPACING, RADIUS, BORDER_WIDTH, SHADOWS } from './spacing';
export { ICON_SIZES, AVATAR_SIZES, CONTROL_SIZES, SIZES, OPACITY } from './sizes';
export { ANIMATION } from './animation';
