/**
 * Size tokens – icon frames, avatars, controls and component
 * dimensions from the Figma design. Change a value here and every
 * component / screen using it updates.
 */

/** Icon frame sizes (square, in dp). Render glyphs with <IconBox size={…} />. */
export const ICON_SIZES = {
  xxs: 12, // step check, "Set by VMG" lock
  xs: 14, // customer-type feature check
  sm: 16, // chip icons, phone link
  md: 17, // locked-feature tile icons
  lg: 18, // row chevrons / locks
  xl: 20, // pending banner clock
  ticket: 24, // "Report a trip issue" alert
  default: 22, // field icons, customer-type avatar glyph
  xxl: 26, // camera (individual photo), tab bar icons
  nav: 28, // nav bar back chevron
  xxxl: 30, // camera (company picture)
  badge: 32, // payment received check
  hero: 44, // success check
};

/** Circular / square avatar & badge sizes. */
export const AVATAR_SIZES = {
  step: 24, // numbered stop / step marker
  remove: 26, // round "remove stop" button
  tile: 30, // locked-feature icon tile
  iconSm: 32, // schedule row icon circle
  iconMd: 34, // action sheet icon circle
  iconLg: 36, // location result icon circle
  sm: 40, // pending banner badge
  md: 44, // customer-type card avatar
  driver: 48, // driver avatar
  lg: 56, // profile header avatar
  xl: 64, // individual profile photo
  attachment: 72, // ticket photo thumbnails
  logo: 60, // company logo tile on Profile
  xxl: 88, // company profile picture
  mapPin: 52, // map location pin
  stamp: 62, // "RECEIVED" stamp on the POD
  hero: 96, // registration success badge
};

/** Form controls. */
export const CONTROL_SIZES = {
  radio: 22,
  stepDot: 20,
  progressBar: 4,
  timelineLine: { width: 2, height: 16 },
  stepLine: { width: 1.5, height: 30 }, // "What happens next" connector
  statusDot: 6, // status chip dot
  unreadDot: 8, // unread notification
  routeDot: 12, // trip card route rail dot
  routeDash: { width: 2, height: 4, count: 5 }, // trip card route rail dashes
  notificationDot: 10, // unread badge on the bell
  grabber: { width: 36, height: 5 }, // bottom sheet handle
  mapPinCentre: 20,
  tripTimelineLine: 20, // trip status timeline connector (min height)
  summaryDot: 10, // trip summary route dots
  summaryLine: 1.5, // trip summary route line
  mapMarker: 20, // pickup / drop-off markers on the live map
  truckMarker: 44, // truck on the live map
  // knobTravel = width - knob - knobInset * 2
  toggle: { width: 51, height: 31, knob: 27, knobInset: 2, knobTravel: 20 },
};

/** Component dimensions. */
export const SIZES = {
  navBarHeight: 44,
  navBarSideWidth: 108,
  tabBarHeight: 49, // tab bar without the bottom inset
  mapHeight: 300, // choose location map
  photoThumb: 64, // pickup photo on live tracking
  photoTile: 110, // pickup / drop photos on a completed trip
  photoBanner: 120, // drop photo on "arrived at destination"
  signature: { width: 110, height: 40 },
  trackingSheetMaxHeight: '62%', // live tracking bottom sheet (share of the screen)
  invoiceSeparatorInset: 68, // invoice rows: 16 padding + 40 icon + 12 gap
  notificationSeparatorInset: 52, // notifications: 40 icon + 12 gap
  contactSeparatorInset: 58, // contact rows: 16 padding + 30 tile + 12 gap
  linkSeparatorInset: 62, // link rows: 16 padding + 34 icon + 12 gap
  ctaGlow: { size: 180, left: 210, top: -60 }, // circle on the "Book a trip" card
  buttonHeight: 54,
  formRowHeight: 60,
  toggleRowHeight: 52,
  fieldRowHeight: 56,
  fieldSeparatorInset: 50, // login: 16 padding + 22 icon + 12 gap
  locationSeparatorInset: 48, // choose location: 36 icon circle + 12 gap
  infoRowHeight: 46,
  infoValueWidth: 165,
  inputLineHeight: 22,
  textAreaMinHeight: 96, // ticket details box
  minBottomInset: 16, // bottom space when the device has no gesture bar
  optionRowHeight: 52, // select sheet option row
  sheetMaxHeightRatio: 0.7, // select sheet max height = 70% of the screen
  keyboardScrollMargin: 24, // space kept around a focused input above the keyboard
  logoCard: 112,
  companyLogo: { width: 46, height: 31 }, // VMG logo inside the profile logo tile
  logo: { width: 88, height: 60 },
  loginSubtitleMaxWidth: 300,
  loginGlow: { width: 640, height: 500, top: -270 },
  loader: { small: 56, large: 110 },
  splashLogoWidthRatio: 0.55, // logo width = 55% of the screen width
};

/** Opacity values for interaction states. */
export const OPACITY = {
  pressed: 0.5,
  dimmed: 0.85,
};
