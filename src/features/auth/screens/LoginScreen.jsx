import React, { memo, useCallback, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import FieldRow from '../../../components/ui/FieldRow';
import GroupedList from '../../../components/ui/GroupedList';
import { BORDER_WIDTH, COLORS, RADIUS, SHADOWS, SIZES, SPACING } from '../../../constants/theme';
import { LoginEyeIcon, LoginLockIcon, LoginMailIcon } from '../../../assets/icons';
import { useSignIn } from '../hooks';
import BackgroundGlow from '../../../assets/images/login-glow.svg';

const logoCard = require('../../../assets/images/logo-card.png');

/** Decorative background glow – memoised so typing never re-draws the SVG. */
const LoginGlow = memo(() => {
  const { width: screenWidth } = useWindowDimensions();
  return (
    <BackgroundGlow
      width={SIZES.loginGlow.width}
      height={SIZES.loginGlow.height}
      style={[styles.glow, { left: (screenWidth - SIZES.loginGlow.width) / 2 }]}
      pointerEvents="none"
    />
  );
});

const LoginScreen = ({ navigation }) => {
  const passwordRef = useRef(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisible = useCallback(() => setPasswordVisible(v => !v), []);
  const focusPassword = useCallback(() => passwordRef.current?.focus(), []);

  // POST /auth/login → main app (approved) or pending-approval home.
  const [signIn, signingIn] = useSignIn();
  const handleSignIn = useCallback(() => signIn(email, password), [signIn, email, password]);
  const createAccount = useCallback(() => navigation.navigate('CustomerType'), [navigation]);

  return (
    <ScreenLayout
      contentStyle={styles.content}
      footerGap={SPACING.xs}
      background={<LoginGlow />}
      footer={
        <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.footerText}>
          {'New to VMG Transport? '}
          <AppText
            variant="subheadlineSemiBold"
            color={COLORS.primary}
            accessibilityRole="link"
            onPress={createAccount}
            suppressHighlighting
          >
            Create account
          </AppText>
        </AppText>
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoCard}>
          <Image source={logoCard} style={styles.logo} resizeMode="contain" />
        </View>
        <AppText variant="largeTitle" style={styles.title} accessibilityRole="header">
          Welcome back
        </AppText>
        <AppText variant="body" color={COLORS.textSecondary} style={styles.subtitle}>
          Sign in to manage bookings and track your shipments in real time.
        </AppText>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <GroupedList separatorInset={SIZES.fieldSeparatorInset}>
          <FieldRow
            LeftIcon={LoginMailIcon}
            placeholder="Enter your email address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="username"
            returnKeyType="next"
            onSubmitEditing={focusPassword}
            submitBehavior="submit"
          />
          <FieldRow
            ref={passwordRef}
            LeftIcon={LoginLockIcon}
            RightIcon={LoginEyeIcon}
            onRightIconPress={togglePasswordVisible}
            rightIconLabel={passwordVisible ? 'Hide password' : 'Show password'}
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!passwordVisible}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="password"
            textContentType="password"
            returnKeyType="done"
            onSubmitEditing={handleSignIn}
          />
        </GroupedList>

        <View style={styles.forgotRow}>
          <Pressable hitSlop={SPACING.md}accessibilityRole="button">
            <AppText variant="subheadlineMedium" color={COLORS.primary}>
              Forgot password?
            </AppText>
          </Pressable>
        </View>
      </View>

      {/* Actions */}
      <Button
        variant="primary"
        title={signingIn ? 'Signing in…' : 'Sign In'}
        onPress={handleSignIn}
        disabled={signingIn}
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
    top: SIZES.loginGlow.top,
  },
  content: {
    gap: SPACING.s40,
    paddingTop: SPACING.s40,
  },
  header: {
    alignItems: 'center',
  },
  logoCard: {
    width: SIZES.logoCard,
    height: SIZES.logoCard,
    borderRadius: RADIUS.xxxxl,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.borderSubtle,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: SHADOWS.logo,
  },
  logo: {
    width: SIZES.logo.width,
    height: SIZES.logo.height,
  },
  title: {
    marginTop: SPACING.s28,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: SPACING.md,
    maxWidth: SIZES.loginSubtitleMaxWidth,
    textAlign: 'center',
  },
  form: {
    gap: SPACING.xxl,
  },
  forgotRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  footerText: {
    textAlign: 'center',
  },
});

export default LoginScreen;
