/**
 * ─────────────────────────────────────────────────────────────
 *  GLOBAL FONT CONFIGURATION
 *  Inter is the app font on both Android and iOS. Every screen
 *  and component that uses <AppText>, FONTS or TYPOGRAPHY updates
 *  automatically when this file changes.
 * ─────────────────────────────────────────────────────────────
 *
 * Font files live in src/assets/fonts and are linked to the native
 * projects through react-native.config.js (`npx react-native-asset`).
 * Family names are the PostScript names of the bundled .ttf files.
 */
export const FONTS = {
  regular: { fontFamily: 'Inter-Regular' },
  medium: { fontFamily: 'Inter-Medium' },
  semiBold: { fontFamily: 'Inter-SemiBold' },
  bold: { fontFamily: 'Inter-Bold' },
};

/**
 * Text styles from the Figma "Type/*" styles
 * (size / line height / letter spacing).
 */
export const TYPOGRAPHY = {
  largeTitle: { ...FONTS.bold, fontSize: 34, lineHeight: 41, letterSpacing: -0.74 },
  title1: { ...FONTS.bold, fontSize: 28, lineHeight: 34, letterSpacing: -0.59 },
  title2: { ...FONTS.bold, fontSize: 22, lineHeight: 28, letterSpacing: -0.4 },
  title3: { ...FONTS.semiBold, fontSize: 20, lineHeight: 25, letterSpacing: -0.33 },
  headline: { ...FONTS.semiBold, fontSize: 17, lineHeight: 22, letterSpacing: -0.22 },
  body: { ...FONTS.regular, fontSize: 17, lineHeight: 22, letterSpacing: -0.22 },
  subheadline: { ...FONTS.regular, fontSize: 15, lineHeight: 20, letterSpacing: -0.13 },
  subheadlineMedium: { ...FONTS.medium, fontSize: 15, lineHeight: 20, letterSpacing: -0.13 },
  subheadlineSemiBold: { ...FONTS.semiBold, fontSize: 15, lineHeight: 20, letterSpacing: -0.13 },
  footnote: { ...FONTS.regular, fontSize: 13, lineHeight: 18, letterSpacing: -0.04 },
  footnoteSemiBold: { ...FONTS.semiBold, fontSize: 13, lineHeight: 18, letterSpacing: -0.04 },
  caption1: { ...FONTS.regular, fontSize: 12, lineHeight: 16, letterSpacing: 0.01 },
  caption1Medium: { ...FONTS.medium, fontSize: 12, lineHeight: 16, letterSpacing: 0.01 },
  caption2: { ...FONTS.regular, fontSize: 11, lineHeight: 13, letterSpacing: 0.05 },
  caption2SemiBold: { ...FONTS.semiBold, fontSize: 11, lineHeight: 13, letterSpacing: 0.05 },
  tabLabel: { ...FONTS.medium, fontSize: 10, lineHeight: 12, letterSpacing: 0.1 },
};

/**
 * How long, user-supplied text fits its space: at most `maxLines` lines,
 * shrinking to `minScale` × font size first, then ending with "…".
 */
export const TEXT_FIT = {
  /** Customer / business name in screen headers (largeTitle). */
  headerName: { maxLines: 2, minScale: 0.75 },
  /** Segmented control labels – one line, shrink a little on narrow phones. */
  segment: { maxLines: 1, minScale: 0.8 },
};

/**
 * Text style for <TextInput>. Same as `body` but without lineHeight,
 * which mis-aligns single-line inputs on iOS.
 */
export const INPUT_TEXT = {
  ...FONTS.regular,
  fontSize: 17,
  letterSpacing: -0.22,
};
