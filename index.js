/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/app/App';
import { name as appName } from './app.json';
import { registerPushBackgroundHandlers } from './src/hooks/usePushNotifications';

// Push notifications: must be registered outside React, before the app starts.
registerPushBackgroundHandlers();

AppRegistry.registerComponent(appName, () => App);
