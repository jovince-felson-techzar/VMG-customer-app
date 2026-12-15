import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  StatusBar,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { SPLASH_DURATION } from '../../../constants/config';
import { ANIMATION, COLORS, SIZES } from '../../../constants/theme';
import { restoreSession } from '../hooks';

const logo = require('../../../assets/images/logo.png');

// keep the logo's original proportions
const { width: LOGO_W, height: LOGO_H } = Image.resolveAssetSource(logo);


const SplashScreen = ({ navigation }) => {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const [logoReady, setLogoReady] = useState(false);
  const zoom = useRef(new Animated.Value(0)).current;

  const handleLogoLoaded = useCallback(() => setLogoReady(true), []);

  // Subtle, smooth zoom-in / zoom-out loop (runs on the native thread).
  useEffect(() => {
    const ease = Easing.inOut(Easing.ease);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(zoom, {
          toValue: 1,
          duration: ANIMATION.splashZoom,
          easing: ease,
          useNativeDriver: true,
        }),
        Animated.timing(zoom, {
          toValue: 0,
          duration: ANIMATION.splashZoom,
          easing: ease,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [zoom]);

  // Start the timer only after the logo is on screen,
  // so it is always visible for the full duration.
  useEffect(() => {
    if (!logoReady) {
      return undefined;
    }

    const timer = setTimeout(() => {
      // Signed in before? Open that customer's home, else Login.
      // (replace / reset, so the user cannot go back to the splash screen)
      restoreSession(navigation);
    }, SPLASH_DURATION);

    return () => clearTimeout(timer);
  }, [logoReady, navigation]);

  const scale = zoom.interpolate({ inputRange: [0, 1], outputRange: [ANIMATION.splashScale.from, ANIMATION.splashScale.to] });

  // explicit width + height so the logo always fits inside the screen
  const logoWidth = Math.round(Math.min(screenWidth, screenHeight) * SIZES.splashLogoWidthRatio);
  const logoHeight = Math.round((logoWidth * LOGO_H) / LOGO_W);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Animated.Image
        source={logo}
        resizeMode="contain"
        fadeDuration={0}
        onLoadEnd={handleLogoLoaded}
        style={{ width: logoWidth, height: logoHeight, transform: [{ scale }] }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
});

export default SplashScreen;
