/**
 * App colour palette – taken from the Figma colour variables.
 * Use these keys everywhere instead of hard-coded colour values.
 */
export const COLORS = {
  // Brand
  primary: '#014991', // brand/primary
  primaryLight: '#0A5DB8', // start colour of the primary button gradient
  primaryTint: '#E8F0FA', // brand/primary-tint
  primaryMuted: 'rgba(1, 73, 145, 0.6)', // "Change" link
  primaryDark: '#013A75', // end colour of the "Book a trip" card gradient

  // Neutrals
  white: '#FFFFFF', // neutral/0
  black: '#000000', // neutral/1000
  background: '#F7F7FA', // neutral/50
  fieldBackground: '#F2F2F7', // neutral/100
  divider: '#E5E5EA', // neutral/200
  radioBorder: '#C7C7CC', // neutral/300
  icon: '#8E8E93', // neutral/500

  // Text
  textPrimary: '#1D1D1F', // neutral/900
  textBody: '#3C3C43', // neutral/700
  textSecondary: '#6E6E73', // neutral/600
  textTertiary: '#8E8E93', // neutral/500
  placeholder: '#AEAEB2', // neutral/400 (placeholder text in the design)

  // Lines & borders
  separator: 'rgba(60, 60, 67, 0.2)',
  border: 'rgba(0, 0, 0, 0.12)',
  borderSubtle: 'rgba(0, 0, 0, 0.05)',
  backdrop: 'rgba(0, 0, 0, 0.4)', // behind bottom sheets
  borderLight: 'rgba(0, 0, 0, 0.06)', // cards, round icon buttons
  fill: 'rgba(118, 118, 128, 0.12)', // search field, segmented control track
  searchPlaceholder: 'rgba(60, 60, 67, 0.6)',
  tabBar: 'rgba(255, 255, 255, 0.94)',

  // On the brand gradient
  onPrimaryMuted: 'rgba(255, 255, 255, 0.8)',
  onPrimaryGlow: 'rgba(255, 255, 255, 0.08)',

  // Status
  success: '#34C759', // success/500
  successTint: 'rgba(52, 199, 89, 0.12)', // success/500
  successSurface: '#E3F6E8', // success/100
  successText: '#1E8E3E', // success/700
  danger: '#FF3B30', // danger/500
  dangerTint: '#FFE5E3', // danger/100
  dangerSoft: 'rgba(255, 59, 48, 0.12)', // danger/500 at 12% (icon tiles)
  purpleSoft: 'rgba(175, 82, 222, 0.12)', // purple/500 at 12% (fragile goods)
  info: '#007AFF', // info/500 (email tile)
  warning: '#FF9500', // warning/500 (billing tile)
  indigo: '#5856D6', // indigo/500 (POD tile)
  logoBorder: 'rgba(0, 0, 0, 0.08)',
  attachmentFrom: '#D9C7A8', // ticket photo placeholder gradient
  attachmentTo: '#A88B60',
  stamp: 'rgba(215, 0, 21, 0.7)', // danger/700 – "RECEIVED" stamp on the POD

  // Map & photos
  mapLand: '#EDF1F5', // map/land
  photoFrom: '#C9D6E3', // photo placeholder gradient
  photoTo: '#8FA3B8',
  photoOverlay: 'rgba(0, 0, 0, 0.55)', // timestamp badge on photos
  warningSurface: '#FFF1DE', // warning/100
  warningTint: 'rgba(255, 149, 0, 0.16)', // warning/500
  warningText: '#C25E00', // warning/700
};

/** Light tile backgrounds behind coloured icons, by tone. */
export const TONE_TINTS = {
  blue: COLORS.primaryTint,
  orange: COLORS.warningTint,
  green: COLORS.successTint,
  red: COLORS.dangerSoft,
  purple: COLORS.purpleSoft,
};
