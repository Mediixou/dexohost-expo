import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { requestMediaPermissions, getMediaPermissionStatus, requestNotificationPermission, openSettings } from './src/Permissions';
import WebViewScreen from './src/WebViewScreen';

export default function App() {
  const [perms, setPerms] = useState<{ camera: boolean; mic: boolean } | null>(null);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    (async () => {
      const status = await getMediaPermissionStatus();
      if (status.camera && status.mic) {
        setPerms(status);
      } else {
        const res = await requestMediaPermissions();
        setPerms(res);
        if (!res.camera || !res.mic) setDenied(true);
      }
      requestNotificationPermission().catch(() => {});
    })();
  }, []);

  if (perms === null) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Chargement…</Text>
      </View>
    );
  }

  if (denied) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>
          L'accès à la caméra et au micro est nécessaire pour certaines fonctionnalités.
        </Text>
        <TouchableOpacity style={styles.button} onPress={openSettings}>
          <Text style={styles.buttonText}>Ouvrir les réglages</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <WebViewScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f0f14', padding: 24 },
  text: { color: '#fff', fontSize: 16, textAlign: 'center', marginBottom: 16 },
  button: { backgroundColor: '#3b82f6', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});