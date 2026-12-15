import React, { useCallback, useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import { useScrollToInput } from '../../../components/layout/KeyboardScrollContext';
import Button from '../../../components/ui/Button';
import GroupedList from '../../../components/ui/GroupedList';
import IconBox from '../../../components/ui/IconBox';
import LinkRow from '../../../components/ui/LinkRow';
import SectionHeader from '../../../components/ui/SectionHeader';
import SelectSheet from '../../../components/ui/SelectSheet';
import IssueTypeCard from '../components/IssueTypeCard';
import { ISSUE_TYPES, TICKET_TRIPS } from '../mockData';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  ICON_SIZES,
  INPUT_TEXT,
  OPACITY,
  RADIUS,
  SIZES,
  SPACING,
} from '../../../constants/theme';
import {
  SupportAddPhotoIcon,
  SupportAttachmentIcon,
  SupportTripIcon,
} from '../../../assets/icons';

const MAX_PHOTOS = 4;
const tripOption = trip => `${trip.id} · ${trip.label}`;

/** Details text box – keeps itself above the keyboard. */
const DetailsInput = ({ value, onChangeText }) => {
  const scrollToInput = useScrollToInput();
  const [box, setBox] = useState(null);
  return (
    <View ref={setBox} style={styles.details}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={() => scrollToInput(box)}
        placeholder="Describe what happened"
        placeholderTextColor={COLORS.placeholder}
        selectionColor={COLORS.primary}
        multiline
        textAlignVertical="top"
        style={styles.detailsInput}
        accessibilityLabel="Details"
      />
    </View>
  );
};

/** Support – raise a new ticket for a trip. */
const RaiseTicketScreen = ({ navigation, route }) => {
  const initialTrip =
    TICKET_TRIPS.find(trip => trip.id === route.params?.tripId) ?? TICKET_TRIPS[0];

  const [trip, setTrip] = useState(initialTrip);
  const [tripSheetOpen, setTripSheetOpen] = useState(false);
  const [issueType, setIssueType] = useState(null);
  const [details, setDetails] = useState('');
  const [photos, setPhotos] = useState([]);

  // Dummy until an image picker is added: adds a placeholder photo.
  const addPhoto = useCallback(
    () => setPhotos(list => (list.length < MAX_PHOTOS ? [...list, `photo-${list.length + 1}`] : list)),
    [],
  );

  const submit = useCallback(() => {
    if (!issueType) {
      Alert.alert('Select an issue', 'Tell us what happened before submitting the ticket.');
      return;
    }
    // There is no tickets API in the backend yet, so nothing can be sent.
    Alert.alert(
      'Tickets not available yet',
      'Reporting issues in the app is being set up. Please call VMG operations for help.',
    );
  }, [issueType]);

  return (
    <ScreenLayout
      navBar={{ title: 'New ticket', backLabel: 'Cancel', onBack: navigation.goBack }}
      contentStyle={styles.content}
      footer={<Button title="Submit ticket" onPress={submit} />}
    >
      <SectionHeader title="TRIP" />
      <GroupedList>
        {trip ? (
          <LinkRow
            Icon={SupportTripIcon}
            title={trip.id}
            subtitle={trip.label}
            onPress={() => setTripSheetOpen(true)}
          />
        ) : (
          <LinkRow Icon={SupportTripIcon} title="No trips yet" subtitle="Trips you book will appear here" />
        )}
      </GroupedList>

      <SectionHeader title="WHAT HAPPENED?" />
      <View style={styles.grid}>
        {[ISSUE_TYPES.slice(0, 2), ISSUE_TYPES.slice(2)].map(row => (
          <View key={row[0].key} style={styles.gridRow}>
            {row.map(issue => (
              <IssueTypeCard
                key={issue.key}
                issue={issue}
                selected={issueType === issue.key}
                onPress={() => setIssueType(issue.key)}
              />
            ))}
          </View>
        ))}
      </View>

      <SectionHeader title="DETAILS" />
      <DetailsInput value={details} onChangeText={setDetails} />

      <View style={styles.photos}>
        {photos.map(photo => (
          <View key={photo} style={[styles.photo, styles.attachment]}>
            <IconBox Icon={SupportAttachmentIcon} size={ICON_SIZES.nav} />
          </View>
        ))}
        {photos.length < MAX_PHOTOS ? (
          <Pressable
            onPress={addPhoto}
            accessibilityRole="button"
            accessibilityLabel="Add photo"
            style={({ pressed }) => [styles.photo, styles.addPhoto, pressed && styles.pressed]}
          >
            <IconBox Icon={SupportAddPhotoIcon} size={ICON_SIZES.xxl} />
          </Pressable>
        ) : null}
      </View>

      <SelectSheet
        visible={tripSheetOpen}
        title="Select trip"
        options={TICKET_TRIPS.map(tripOption)}
        value={trip ? tripOption(trip) : undefined}
        onSelect={option => setTrip(TICKET_TRIPS.find(item => tripOption(item) === option))}
        onClose={() => setTripSheetOpen(false)}
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s16,
    paddingTop: SPACING.md,
  },
  grid: {
    gap: SPACING.lg,
  },
  gridRow: {
    flexDirection: 'row',
    gap: SPACING.lg,
  },
  details: {
    minHeight: SIZES.textAreaMinHeight,
    paddingHorizontal: SPACING.s16,
    paddingVertical: SPACING.xxl,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.fieldBackground,
  },
  detailsInput: {
    ...INPUT_TEXT,
    flex: 1,
    padding: SPACING.none,
    color: COLORS.textPrimary,
    includeFontPadding: false,
  },
  photos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.lg,
  },
  photo: {
    width: AVATAR_SIZES.attachment,
    height: AVATAR_SIZES.attachment,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachment: {
    backgroundImage: `linear-gradient(135deg, ${COLORS.attachmentFrom} 0%, ${COLORS.attachmentTo} 71%)`,
  },
  addPhoto: {
    borderWidth: BORDER_WIDTH.dashed,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    backgroundColor: COLORS.fieldBackground,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
});

export default RaiseTicketScreen;
