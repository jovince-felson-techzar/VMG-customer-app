import React, { memo, useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { ANIMATION, COLORS, CONTROL_SIZES, RADIUS, SHADOWS, SPACING } from '../../constants/theme';

/**
 * iOS-style switch (Figma "Switch"). Looks the same on Android and iOS.
 * The "on" colour fades in as a layer, so the whole animation runs on
 * the native thread (no JS work per frame).
 *
 * @param {boolean}  value
 * @param {Function} onValueChange - called with the new value
 * @param {string}   onColor       - track colour when on
 */
const Toggle = ({
  value = false,
  onValueChange,
  accessibilityLabel,
  disabled,
  onColor = COLORS.primary,
}) => {
  const progress = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: value ? 1 : 0,
      duration: ANIMATION.toggle,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [progress, value]);

  const knobStyle = {
    transform: [
      {
        translateX: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, CONTROL_SIZES.toggle.knobTravel],
        }),
      },
    ],
  };

  return (
    <Pressable
      onPress={() => onValueChange?.(!value)}
      disabled={disabled}
      hitSlop={SPACING.md}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value, disabled: !!disabled }}
    >
      <View style={styles.track}>
        <Animated.View style={[styles.trackOn, { opacity: progress, backgroundColor: onColor }]} />
        <Animated.View style={[styles.knob, knobStyle]} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  track: {
    width: CONTROL_SIZES.toggle.width,
    height: CONTROL_SIZES.toggle.height,
    borderRadius: RADIUS.full,
    padding: CONTROL_SIZES.toggle.knobInset,
    backgroundColor: COLORS.divider,
  },
  trackOn: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
  },
  knob: {
    width: CONTROL_SIZES.toggle.knob,
    height: CONTROL_SIZES.toggle.knob,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.control,
  },
});

export default memo(Toggle);
