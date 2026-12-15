import React, { useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import RegistrationStep from '../../components/RegistrationStep';
import AppText from '../../../../components/ui/AppText';
import IconBox from '../../../../components/ui/IconBox';
import { INDIVIDUAL_DETAILS_SECTIONS } from '../../registrationFields';
import { useEmailCheck } from '../../hooks';
import { AVATAR_SIZES, COLORS, ICON_SIZES, RADIUS, SPACING } from '../../../../constants/theme';
import { RegisterCameraIcon } from '../../../../assets/icons';

/** Individual 1 / 2 – Personal details. Checks the email is free before moving on. */
const IndividualDetailsScreen = ({ navigation }) => {
  const [checkEmail, checking] = useEmailCheck();

  const handleContinue = useCallback(async () => {
    if (await checkEmail()) {
      navigation.navigate('IndividualAddress');
    }
  }, [checkEmail, navigation]);

  return (
    <RegistrationStep
      step={1}
      total={2}
      title="Personal details"
      description="Tell us who you are and how VMG can reach you."
      customerType="individual"
      sections={INDIVIDUAL_DETAILS_SECTIONS}
      sectionGap={SPACING.s22}
      onContinue={handleContinue}
      busy={checking}
      extra={
        <Pressable style={styles.photo} accessibilityRole="button" accessibilityLabel="Add profile photo">
          <View style={styles.avatar}>
            <IconBox Icon={RegisterCameraIcon} size={ICON_SIZES.xxl} />
          </View>
          <View style={styles.photoText}>
            <AppText variant="subheadlineSemiBold" color={COLORS.primary}>
              Add profile photo
            </AppText>
            <AppText variant="footnote" color={COLORS.textTertiary}>
              Optional
            </AppText>
          </View>
        </Pressable>
      }
    />
  );
};

const styles = StyleSheet.create({
  photo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xxl,
  },
  avatar: {
    width: AVATAR_SIZES.xl,
    height: AVATAR_SIZES.xl,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.fieldBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoText: {
    flex: 1,
    gap: SPACING.xxs,
  },
});

export default IndividualDetailsScreen;
