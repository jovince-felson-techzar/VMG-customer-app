import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import TabBar from '../components/layout/TabBar';
import { TabsContext } from '../components/layout/TabsContext';
import { COLORS } from '../constants/theme';
import { usePushNotifications } from '../hooks/usePushNotifications';
import {
  TabHomeActiveIcon,
  TabHomeIcon,
  TabInvoicesActiveIcon,
  TabInvoicesIcon,
  TabProfileActiveIcon,
  TabProfileIcon,
  TabSupportActiveIcon,
  TabSupportIcon,
  TabTripsActiveIcon,
  TabTripsIcon,
} from '../assets/icons';

/*
 * Tab screens are required the first time their tab is opened (same
 * lazy loading as the stack screens in navigation.jsx).
 */
const TABS = [
  {
    key: 'home',
    label: 'Home',
    Icon: TabHomeIcon,
    ActiveIcon: TabHomeActiveIcon,
    getComponent: () => require('../features/home/screens/HomeScreen').default,
  },
  {
    key: 'trips',
    label: 'Trips',
    Icon: TabTripsIcon,
    ActiveIcon: TabTripsActiveIcon,
    getComponent: () => require('../features/orders/screens/MyTripsScreen').default,
  },
  {
    key: 'invoices',
    label: 'Invoices',
    Icon: TabInvoicesIcon,
    ActiveIcon: TabInvoicesActiveIcon,
    getComponent: () => require('../features/invoices/screens/InvoicesScreen').default,
  },
  {
    key: 'support',
    label: 'Support',
    Icon: TabSupportIcon,
    ActiveIcon: TabSupportActiveIcon,
    getComponent: () => require('../features/support/screens/SupportScreen').default,
  },
  {
    key: 'profile',
    label: 'Profile',
    Icon: TabProfileIcon,
    ActiveIcon: TabProfileActiveIcon,
    getComponent: () => require('../features/profile/screens/ProfileScreen').default,
  },
];

/**
 * Main app after sign-in: five tab screens + the bottom tab bar.
 *
 * Opened tabs stay mounted (hidden when not selected), so each tab keeps
 * its scroll position and state. Other screens open a tab with
 * `navigation.popTo('MainTabs', { tab: 'trips' })`.
 */
const MainTabs = ({ navigation, route }) => {
  const [activeKey, setActiveKey] = useState(route.params?.tab ?? 'home');
  const [openedKeys, setOpenedKeys] = useState(() => [activeKey]);

  // Push notifications for the signed-in customer (trip status updates).
  usePushNotifications();

  const switchTab = useCallback(key => {
    setActiveKey(key);
    setOpenedKeys(keys => (keys.includes(key) ? keys : [...keys, key]));
  }, []);

  // A tab requested through route params (e.g. "Back to home").
  const requestedTab = route.params?.tab;
  const requestedAt = route.params?.at;
  useEffect(() => {
    if (requestedTab) {
      switchTab(requestedTab);
    }
  }, [requestedTab, requestedAt, switchTab]);

  return (
    <TabsContext.Provider value={switchTab}>
      <View style={styles.screen}>
        {TABS.filter(tab => openedKeys.includes(tab.key)).map(tab => {
          const Screen = tab.getComponent();
          return (
            <View
              key={tab.key}
              style={[styles.page, tab.key !== activeKey && styles.hidden]}
            >
              <Screen navigation={navigation} route={route} />
            </View>
          );
        })}
        <TabBar tabs={TABS} activeKey={activeKey} onSelect={switchTab} />
      </View>
    </TabsContext.Provider>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  page: {
    flex: 1,
  },
  hidden: {
    display: 'none',
  },
});

export default MainTabs;
