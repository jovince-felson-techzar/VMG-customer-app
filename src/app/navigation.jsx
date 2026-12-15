import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableFreeze } from 'react-native-screens';
import SplashScreen from '../features/auth/screens/SplashScreen';
import LoginScreen from '../features/auth/screens/LoginScreen';
import { FONTS } from '../constants/theme';

// Pause rendering of screens that are not visible (better performance)
enableFreeze(true);

const Stack = createNativeStackNavigator();

// header titles also follow the global font
const screenOptions = {
  headerTitleStyle: FONTS.semiBold,
};

// Onboarding screens draw their own nav bar (Figma "Nav Bar")
const noHeader = { headerShown: false };
const submittedOptions = { gestureEnabled: false };

/*
 * Screens other than Splash / Login are loaded lazily with `getComponent`:
 * their code is only evaluated the first time they are opened, which keeps
 * app start-up fast and memory low.
 */
const Navigation = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Splash" screenOptions={screenOptions}>
      <Stack.Group screenOptions={noHeader}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* Registration – customer type */}
        <Stack.Screen
          name="CustomerType"
          getComponent={() => require('../features/auth/screens/CustomerTypeScreen').default}
        />

        {/* Registration – company flow (6 steps) */}
        <Stack.Screen
          name="CompanyProfile"
          getComponent={() =>
            require('../features/auth/screens/company/CompanyProfileScreen').default
          }
        />
        <Stack.Screen
          name="CompanyAddress"
          getComponent={() =>
            require('../features/auth/screens/company/CompanyAddressScreen').default
          }
        />
        <Stack.Screen
          name="CompanyBilling"
          getComponent={() =>
            require('../features/auth/screens/company/CompanyBillingScreen').default
          }
        />
        <Stack.Screen
          name="CompanyOperationContact"
          getComponent={() =>
            require('../features/auth/screens/company/CompanyOperationContactScreen').default
          }
        />
        <Stack.Screen
          name="CompanyFinanceContact"
          getComponent={() =>
            require('../features/auth/screens/company/CompanyFinanceContactScreen').default
          }
        />
        <Stack.Screen
          name="CompanyPodContact"
          getComponent={() =>
            require('../features/auth/screens/company/CompanyPodContactScreen').default
          }
        />

        {/* Registration – individual flow (2 steps) */}
        <Stack.Screen
          name="IndividualDetails"
          getComponent={() =>
            require('../features/auth/screens/individual/IndividualDetailsScreen').default
          }
        />
        <Stack.Screen
          name="IndividualAddress"
          getComponent={() =>
            require('../features/auth/screens/individual/IndividualAddressScreen').default
          }
        />

        <Stack.Screen
          name="RegistrationSubmitted"
          options={submittedOptions}
          getComponent={() =>
            require('../features/auth/screens/RegistrationSubmittedScreen').default
          }
        />

        {/* After sign-in */}
        <Stack.Screen
          name="PendingApproval"
          getComponent={() => require('../features/home/screens/PendingApprovalScreen').default}
        />
        <Stack.Screen
          name="ProfileDetails"
          getComponent={() =>
            require('../features/profile/screens/ProfileDetailsScreen').default
          }
        />

        {/* Main app (tabs) and the screens opened from it */}
        <Stack.Screen
          name="MainTabs"
          options={submittedOptions}
          getComponent={() => require('./tabs').default}
        />
        <Stack.Screen
          name="Notifications"
          getComponent={() => require('../features/home/screens/NotificationsScreen').default}
        />

        {/* Booking */}
        <Stack.Screen
          name="NewBooking"
          getComponent={() => require('../features/orders/screens/NewBookingScreen').default}
        />
        <Stack.Screen
          name="ChooseLocation"
          getComponent={() => require('../features/orders/screens/ChooseLocationScreen').default}
        />
        <Stack.Screen
          name="ReviewBooking"
          getComponent={() => require('../features/orders/screens/ReviewBookingScreen').default}
        />
        <Stack.Screen
          name="RequestSubmitted"
          options={submittedOptions}
          getComponent={() => require('../features/orders/screens/RequestSubmittedScreen').default}
        />

        {/* Trip status & tracking */}
        <Stack.Screen
          name="TripReview"
          getComponent={() => require('../features/tracking/screens/TripReviewScreen').default}
        />
        <Stack.Screen
          name="TripDriverAssigned"
          getComponent={() =>
            require('../features/tracking/screens/TripDriverAssignedScreen').default
          }
        />
        <Stack.Screen
          name="TripAccepted"
          getComponent={() => require('../features/tracking/screens/TripAcceptedScreen').default}
        />
        <Stack.Screen
          name="LiveTracking"
          getComponent={() => require('../features/tracking/screens/LiveTrackingScreen').default}
        />
        <Stack.Screen
          name="TripArrived"
          getComponent={() => require('../features/tracking/screens/TripArrivedScreen').default}
        />
        <Stack.Screen
          name="PodDocument"
          getComponent={() => require('../features/tracking/screens/PodDocumentScreen').default}
        />
        <Stack.Screen
          name="TripCompleted"
          getComponent={() => require('../features/tracking/screens/TripCompletedScreen').default}
        />

        {/* Invoices */}
        <Stack.Screen
          name="InvoiceDetail"
          getComponent={() => require('../features/invoices/screens/InvoiceDetailScreen').default}
        />
        <Stack.Screen
          name="PaymentReceived"
          getComponent={() =>
            require('../features/invoices/screens/PaymentReceivedScreen').default
          }
        />

        {/* Support */}
        <Stack.Screen
          name="RaiseTicket"
          getComponent={() => require('../features/support/screens/RaiseTicketScreen').default}
        />
        <Stack.Screen
          name="TicketDetail"
          getComponent={() => require('../features/support/screens/TicketDetailScreen').default}
        />

        {/* Profile */}
        <Stack.Screen
          name="ProfileSection"
          getComponent={() => require('../features/profile/screens/ProfileSectionScreen').default}
        />
      </Stack.Group>
    </Stack.Navigator>
  </NavigationContainer>
);

export default Navigation;
