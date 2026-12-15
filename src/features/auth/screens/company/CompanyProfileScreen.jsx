import React, { useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import RegistrationStep from '../../components/RegistrationStep';
import AppText from '../../../../components/ui/AppText';
import IconBox from '../../../../components/ui/IconBox';
import { COMPANY_PROFILE_SECTIONS } from '../../registrationFields';
import { useEmailCheck } from '../../hooks';
import { AVATAR_SIZES, COLORS, ICON_SIZES, RADIUS, SPACING } from '../../../../constants/theme';
import { RegisterCameraLargeIcon } from '../../../../assets/icons';

/** Company 1 / 6 – Company profile. Checks the email is free before moving on. */
const CompanyProfileScreen = ({ navigation }) => {
  const [checkEmail, checking] = useEmailCheck();

  const handleContinue = useCallback(async () => {
    if (await checkEmail()) {
      navigation.navigate('CompanyAddress');
    }
  }, [checkEmail, navigation]);

  return (
    <RegistrationStep
      step={1}
      total={6}
      title="Company profile"
      description="Tell us about your business. VMG verifies these details before your first booking."
      customerType="company"
      sections={COMPANY_PROFILE_SECTIONS}
      onContinue={handleContinue}
      busy={checking}
      extra={
        <Pressable
          style={styles.picture}
          accessibilityRole="button"
          accessibilityLabel="Add profile picture"
        >
          <View style={styles.avatar}>
            <IconBox Icon={RegisterCameraLargeIcon} size={ICON_SIZES.xxxl} />
          </View>
          <AppText variant="subheadlineMedium" color={COLORS.primary}>
            Add profile picture
          </AppText>
        </Pressable>
      }
    />
  );
};

const styles = StyleSheet.create({
  picture: {
    alignItems: 'center',
    gap: SPACING.lg,
  },
  avatar: {
    width: AVATAR_SIZES.xxl,
    height: AVATAR_SIZES.xxl,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.fieldBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CompanyProfileScreen;
