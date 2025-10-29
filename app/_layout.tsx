import { Stack } from "expo-router";

import "./global.css";
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'https://31bab3c4140adc75a102fe15e2394842@o4510271739330560.ingest.us.sentry.io/4510272692551680',

  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Enable Logs
  enableLogs: true,

  // Configure Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__,
});

export default Sentry.wrap(function RootLayout() {

 
  return <Stack />;
});