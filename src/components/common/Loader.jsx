import React, { memo, useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, View } from 'react-native';
import AppText from '../ui/AppText';
import { ANIMATION, COLORS, SIZES, SPACING } from '../../constants/theme';
import { moderateScale } from '../../utils/responsive';

const logo = require('../../assets/images/logo.png');

// keep the logo's original proportions at any size
const { width: LOGO_W, height: LOGO_H } = Image.resolveAssetSource(logo);

const PRESET_SIZES = {
  small: moderateScale(SIZES.loader.small),
  large: moderateScale(SIZES.loader.large),
};

/**
 * Common reusable loader – the app logo with a soft "breathing" pulse.
 * The animation runs on the native UI thread, so it stays smooth on
 * Android and iOS even while JavaScript is busy.
 *
 * @param {'small'|'large'|number} size       - preset or logo width in dp
 * @param {string}                 message    - optional text under the logo
 * @param {boolean}                fullScreen - fill the screen and centre the loader
 * @param {Function}               onLoad     - called once the logo image is displayed
 * @param {object}                 style      - extra container styles
 */
const Loader = ({ size = 'large', message, fullScreen = false, onLoad, style }) => {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const ease = Easing.inOut(Easing.sin);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: ANIMATION.loaderBreath,
          easing: ease,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: ANIMATION.loaderBreath,
          easing: ease,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const width = typeof size === 'number' ? size : PRESET_SIZES[size];

  const { loaderOpacity, loaderScale } = ANIMATION;
  const animatedStyle = {
    opacity: pulse.interpolate({
      inputRange: [0, 1],
      outputRange: [loaderOpacity.from, loaderOpacity.to],
    }),
    transform: [
      {
        scale: pulse.interpolate({
          inputRange: [0, 1],
          outputRange: [loaderScale.from, loaderScale.to],
        }),
      },
    ],
  };

  return (
    <View
      style={[styles.container, fullScreen && styles.fullScreen, style]}
      accessibilityRole="progressbar"
      accessibilityLabel={message || 'Loading'}
    >
      <Animated.Image
        source={logo}
        resizeMode="contain"
        fadeDuration={0}
        onLoadEnd={onLoad}
        style={[{ width, aspectRatio: LOGO_W / LOGO_H }, animatedStyle]}
      />
      {message ? (
        <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.message}>
          {message}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: moderateScale(SPACING.s16),
  },
  fullScreen: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  message: {
    marginTop: moderateScale(SPACING.s16),
  },
});

// memo: re-render only when props change
export default memo(Loader);
