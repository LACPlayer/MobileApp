import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
  Stack,
} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { MediaCenterProvider } from '@/contexts/mediaCenterContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TextContextProvider } from '@/contexts/TextSizeContext';
import Toast from 'react-native-toast-message';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TextContextProvider>
        <MediaCenterProvider>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen
                    name="(protected)"
                    options={{ gestureEnabled: false }}
                />
            </Stack>
            <Toast/>
          </ThemeProvider>
        </MediaCenterProvider>
      </TextContextProvider>
    </GestureHandlerRootView>
  );
}
