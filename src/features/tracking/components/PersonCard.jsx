import React, { memo } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconCircle from '../../../components/ui/IconCircle';
import DetailColumns from './DetailColumns';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  OPACITY,
  RADIUS,
  SPACING,
} from '../../../constants/theme';
import { TripCallIcon, TripMessageIcon } from '../../../assets/icons';

const AVATAR_TONES = {
  blue: { background: COLORS.primaryTint, color: COLORS.primary },
  green: { background: COLORS.successTint, color: COLORS.successText },
};

const phoneUrl = (scheme, phone) => `${scheme}:${phone.replace(/[^\d+]/g, '')}`;

const ContactButton = ({ Icon, label, onPress }) => (
  <Pressable
    onPress={onPress}
    hitSlop={SPACING.xs}
    accessibilityRole="button"
    accessibilityLabel={label}
    style={({ pressed }) => pressed && styles.pressed}
  >
    <IconCircle Icon={Icon} size={AVATAR_SIZES.sm} backgroundColor={COLORS.primaryTint} />
  </Pressable>
);

/**
 * Person card: initials avatar, name, role line, optional message / call
 * buttons and optional detail columns (driver & truck, person in charge,
 * replacement driver).
 *
 * @param {object} person     - { initials, name, meta, phone }
 * @param {Array}  details    - DetailColumns items shown under a separator
 * @param {'blue'|'green'} avatarTone
 */
const PersonCard = ({ person, details, avatarTone = 'blue' }) => {
  const tone = AVATAR_TONES[avatarTone];
  return (
    <View style={styles.card}>
      <View style={styles.person}>
        <View style={[styles.avatar, { backgroundColor: tone.background }]}>
          <AppText variant="headline" color={tone.color}>
            {person.initials}
          </AppText>
        </View>
        <View style={styles.texts}>
          <AppText variant="headline">{person.name}</AppText>
          <AppText variant="footnote" color={COLORS.textSecondary}>
            {person.meta}
          </AppText>
        </View>
        {person.phone ? (
          <>
            <ContactButton
              Icon={TripMessageIcon}
              label={`Message ${person.name}`}
              onPress={() => Linking.openURL(phoneUrl('sms', person.phone))}
            />
            <ContactButton
              Icon={TripCallIcon}
              label={`Call ${person.name}`}
              onPress={() => Linking.openURL(phoneUrl('tel', person.phone))}
            />
          </>
        ) : null}
      </View>

      {details ? (
        <>
          <View style={styles.separator} />
          <DetailColumns items={details} />
        </>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: SPACING.xl,
    padding: SPACING.s16,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.fieldBackground,
  },
  person: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
  },
  avatar: {
    width: AVATAR_SIZES.driver,
    height: AVATAR_SIZES.driver,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: {
    flex: 1,
    gap: SPACING.xxs,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  separator: {
    height: BORDER_WIDTH.hairline,
    backgroundColor: COLORS.separator,
  },
});

export default memo(PersonCard);
