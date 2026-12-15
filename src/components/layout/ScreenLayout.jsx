import React, { useCallback, useEffect, useRef } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import NavBar from './NavBar';
import { KeyboardScrollContext } from './KeyboardScrollContext';
import { COLORS, SIZES, SPACING } from '../../constants/theme';

const KEYBOARD_DISMISS_MODE = Platform.OS === 'ios' ? 'interactive' : 'on-drag';

/**
 * Standard screen wrapper used by every onboarding screen.
 *
 * - draws under the status bar and pads by the safe-area insets
 * - optional NavBar
 * - scrollable content that stays above the keyboard
 *   (KeyboardAvoidingView – needed on Android too because the app
 *   runs edge-to-edge, where adjustResize has no effect)
 * - keeps the focused input visible (see KeyboardScrollContext)
 * - optional footer pinned to the bottom (primary action area)
 *
 * @param {object}    navBar          - NavBar props; omit for no nav bar
 * @param {ReactNode} footer          - pinned bottom content (buttons)
 * @param {number}    footerGap       - space between footer and home indicator
 * @param {number}    footerTopPadding
 * @param {string}    backgroundColor
 * @param {object}    contentStyle    - style for the scroll content container
 * @param {ReactNode} background      - decorative layer drawn behind everything
 * @param {boolean}   inTabs          - screen sits above the tab bar (the tab bar
 *                                      already covers the bottom safe area)
 */
const ScreenLayout = ({
  navBar,
  footer,
  footerGap = SPACING.md,
  footerTopPadding = SPACING.xl,
  backgroundColor = COLORS.white,
  contentStyle,
  background,
  inTabs = false,
  children,
}) => {
  const insets = useSafeAreaInsets();
  const bottomInset = inTabs ? SPACING.s24 : Math.max(insets.bottom, SIZES.minBottomInset);

  const scrollRef = useRef(null);
  const contentRef = useRef(null);
  const focusedInput = useRef(null);
  const viewport = useRef({ height: 0, offset: 0 });

  // Scroll so the focused input sits inside the visible area.
  const revealFocusedInput = useCallback(() => {
    const input = focusedInput.current;
    if (!input || !contentRef.current || !scrollRef.current) {
      return;
    }
    input.measureLayout(contentRef.current, (x, y, width, height) => {
      const { height: visibleHeight, offset } = viewport.current;
      const top = y - SIZES.keyboardScrollMargin;
      const bottom = y + height + SIZES.keyboardScrollMargin;
      let target = null;
      if (top < offset) {
        target = Math.max(top, 0);
      } else if (bottom > offset + visibleHeight) {
        target = bottom - visibleHeight;
      }
      if (target !== null) {
        viewport.current.offset = target;
        scrollRef.current?.scrollTo({ y: target, animated: true });
      }
    });
  }, []);

  const scrollToInput = useCallback(
    input => {
      focusedInput.current = input;
      revealFocusedInput();
    },
    [revealFocusedInput],
  );

  useEffect(() => {
    const shown = Keyboard.addListener('keyboardDidShow', revealFocusedInput);
    const hidden = Keyboard.addListener('keyboardDidHide', () => {
      focusedInput.current = null;
    });
    return () => {
      shown.remove();
      hidden.remove();
    };
  }, [revealFocusedInput]);

  // Visible height changes when the keyboard opens / closes.
  const handleLayout = useCallback(
    event => {
      viewport.current.height = event.nativeEvent.layout.height;
      revealFocusedInput();
    },
    [revealFocusedInput],
  );

  // Offset is tracked at the end of user scrolls only (no per-frame JS work).
  const handleScrollEnd = useCallback(event => {
    viewport.current.offset = event.nativeEvent.contentOffset.y;
  }, []);

  return (
    <KeyboardScrollContext.Provider value={scrollToInput}>
      <View style={[styles.screen, { backgroundColor, paddingTop: insets.top }]}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        {background}

        {navBar ? <NavBar {...navBar} /> : null}

        <KeyboardAvoidingView style={styles.flex} behavior="padding">
          <ScrollView
            ref={scrollRef}
            style={styles.flex}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode={KEYBOARD_DISMISS_MODE}
            showsVerticalScrollIndicator={false}
            onLayout={handleLayout}
            onScrollEndDrag={handleScrollEnd}
            onMomentumScrollEnd={handleScrollEnd}
          >
            <View
              ref={contentRef}
              style={[styles.content, !footer && { paddingBottom: bottomInset }, contentStyle]}
            >
              {children}
            </View>
          </ScrollView>

          {footer ? (
            <View
              style={[
                styles.footer,
                { paddingTop: footerTopPadding, paddingBottom: bottomInset + footerGap },
              ]}
            >
              {footer}
            </View>
          ) : null}
        </KeyboardAvoidingView>
      </View>
    </KeyboardScrollContext.Provider>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: SPACING.screenX,
  },
  footer: {
    paddingHorizontal: SPACING.screenX,
    gap: SPACING.xl,
  },
});

export default ScreenLayout;
