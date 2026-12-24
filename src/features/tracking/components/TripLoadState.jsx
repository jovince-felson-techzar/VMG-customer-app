import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Loader from '../../../components/common/Loader';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import { COLORS, SPACING } from '../../../constants/theme';

const TripLoadState = ({ error, onRetry }) => {
  if (!error) {
    return <Loader message="Loading trip" />;
  }
  const status = error.response?.status;
  const message = !error.response
    ? "Can't reach the server. Check your internet connection."
    : status === 404
    ? 'This trip could not be found.'
    : 'This trip could not be loaded.';
  return (
    <View style={styles.error}>
      <AppText
        variant="subheadline"
        color={COLORS.textSecondary}
        style={styles.center}
      >
        {message}
      </AppText>
      {status === 404 ? null : (
        <Button variant="secondary" title="Try again" onPress={onRetry} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  error: {
    gap: SPACING.s16,
    paddingTop: SPACING.s24,
  },
  center: {
    textAlign: 'center',
  },
});

export default memo(TripLoadState);
