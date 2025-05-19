import { Platform } from 'react-native';

const WEB_URL     = process.env.EXPO_PUBLIC_API_URL!;
const ANDROID_URL = process.env.EXPO_PUBLIC_ANDROID_API_URL!;

export const BASE_URL =
  Platform.OS === 'android'
    ? ANDROID_URL
    : WEB_URL;

console.log('[BASE_URL]', BASE_URL); //later weghalen
