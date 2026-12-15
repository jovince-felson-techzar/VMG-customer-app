/**
 * Spacing, radius, border and shadow tokens – from the Figma
 * "space/*" and "radius/*" variables and "Shadow/*" effects.
 * Use these instead of raw numbers.
 */
export const SPACING = {
  none: 0,
  xxs: 2,
  xxxs: 3,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  xxl: 14,
  s16: 16,
  s20: 20,
  s22: 22,
  s24: 24,
  s28: 28,
  s32: 32,
  s40: 40,

  // Common layout values
  screenX: 24, // horizontal screen padding
};

export const RADIUS = {
  xs: 6, // document page
  sm: 8,
  md: 10, // search field, segmented control
  lg: 12, // small buttons
  xl: 14, // buttons, grouped rows
  xxl: 16, // cards
  xxxl: 20, // feature cards, action sheet
  xxxxl: 28, // login logo card
  full: 999,
};

/** Border / stroke widths. */
export const BORDER_WIDTH = {
  hairline: 0.5, // list separators
  thin: 1, // cards, outline button
  regular: 1.5, // unselected radio / step dot
  thick: 2, // selected card, stop marker ring
  dashed: 1.5, // "Add another route" outline
  routeDot: 3.5, // hollow route dot ring
  pin: 4, // map pin centre ring, tracking map markers
  summaryDot: 3, // hollow dot on the trip summary route line
  truckMarker: 3, // white ring around the truck on the live map
  stepCurrent: 5, // current step dot ring
  radioSelected: 7, // selected radio ring
};

/** Shared shadows (Figma "Shadow/*" effects). */
export const SHADOWS = {
  button: '0px 8px 20px -6px rgba(1, 73, 145, 0.25)', // Shadow/Brand · button
  logo: '0px 1px 3px 0px rgba(0, 0, 0, 0.04), 0px 12px 32px 0px rgba(1, 73, 145, 0.12)',
  control: '0px 3px 8px 0px rgba(0, 0, 0, 0.14)', // Shadow/MD · control
  card: '0px 4px 16px 0px rgba(0, 0, 0, 0.05)', // Shadow/SM · card
  sheet: '0px -8px 24px 0px rgba(0, 0, 0, 0.1)', // Shadow/Sheet
  popover: '0px 4px 16px 0px rgba(0, 0, 0, 0.12)', // Shadow/LG · popover (document page)
};
