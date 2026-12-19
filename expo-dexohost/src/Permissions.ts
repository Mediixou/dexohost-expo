import { Camera } from 'expo-camera';
import { Audio } from 'expo-av';
import { Linking, Platform } from 'react-native';

export async function requestMediaPermissions(): Promise<{ camera: boolean; mic: boolean }> {
  const cam = await Camera.requestCameraPermissionsAsync();
  const mic = await Audio.requestPermissionsAsync();
  return { camera: cam.status === 'granted', mic: mic.status === 'granted' };
}

export async function getMediaPermissionStatus(): Promise<{ camera: boolean; mic: boolean }> {
  const cam = await Camera.getCameraPermissionsAsync();
  const mic = await Audio.getPermissionsAsync();
  return { camera: cam.status === 'granted', mic: mic.status === 'granted' };
}

export function openSettings() {
  if (Platform.OS === 'ios') {
    Linking.openURL('app-settings:');
  } else {
    Linking.openSettings();
  }
}