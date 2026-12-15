import React, { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import GroupedList from '../../../components/ui/GroupedList';
import NotificationRow from '../components/NotificationRow';
import { COLORS, SIZES, SPACING } from '../../../constants/theme';

// There is no notifications API in the backend yet, so the list is empty
// (no sample notifications). Each group: { section, items: [{ id, title, time,
// message, Icon, tone, unread, target: [screen, params] }] }.
const NOTIFICATIONS = [];

/** Notifications (opened from the bell on Home). */
const NotificationsScreen = ({ navigation }) => {
  const [allRead, setAllRead] = useState(false);
  const readAll = useCallback(() => setAllRead(true), []);

  return (
    <ScreenLayout
      navBar={{
        title: 'Notifications',
        backLabel: 'Home',
        onBack: navigation.goBack,
        actionLabel: 'Read all',
        onAction: readAll,
      }}
      contentStyle={styles.content}
    >
      {NOTIFICATIONS.map(group => (
        <View key={group.section}>
          <AppText variant="title3" accessibilityRole="header" style={styles.section}>
            {group.section}
          </AppText>
          <GroupedList
            backgroundColor={COLORS.white}
            separatorInset={SIZES.notificationSeparatorInset}
          >
            {group.items.map(item => (
              <NotificationRow
                key={item.id}
                item={allRead ? { ...item, unread: false } : item}
                onPress={() => navigation.navigate(...item.target)}
              />
            ))}
          </GroupedList>
        </View>
      ))}
      {NOTIFICATIONS.length === 0 ? (
        <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.empty}>
          No notifications yet. Updates on your trips, invoices and tickets will appear here.
        </AppText>
      ) : null}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingTop: SPACING.xs,
  },
  section: {
    paddingTop: SPACING.s16,
    paddingBottom: SPACING.sm,
  },
  empty: {
    textAlign: 'center',
    paddingTop: SPACING.s24,
  },
});

export default NotificationsScreen;
