import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Loader from '../../../components/common/Loader';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import { COLORS, SPACING } from '../../../constants/theme';

/**
 * Shown while the customer's profile (GET /customers/me) is loading,
 * or when it could not be loaded (with a retry button).
 *
 * @param {Error}    error   - the failed request, if any
 * @param {Function} onRetry
 */
const ProfileLoadState = ({ error, onRetry }) =>
  error ? (
    <View style={styles.error}>
      <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.center}>
        {error.response
          ? 'Your profile could not be loaded.'
          : "Can't reach the server. Check your internet connection."}
      </AppText>
      <Button variant="secondary" title="Try again" onPress={onRetry} />
    </View>
  ) : (
    <Loader message="Loading your profile" />
  );

const styles = StyleSheet.create({
  error: {
    gap: SPACING.s16,
    paddingTop: SPACING.s24,
  },
  center: {
    textAlign: 'center',
  },
});

export default memo(ProfileLoadState);
