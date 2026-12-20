import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  requestMediaPermissions,
  requestNotificationPermission,
} from './src/Permissions';
import WebViewScreen from './src/WebViewScreen';

export default function App() {
  useEffect(() => {
    (async () => {
      try {
        await requestMediaPermissions();
      } catch {}
      try {
        await requestNotificationPermission();
      } catch {}
    })();
  }, []);

  return (
    <SafeAreaProvider>
      <WebViewScreen />
    </SafeAreaProvider>
  );
}
