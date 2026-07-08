import { DarkTheme, ThemeProvider } from 'expo-router/react-navigation';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { Colors } from '@/constants/theme';

// Prevent splash screen from auto-hiding until we're ready
SplashScreen.preventAutoHideAsync();

/**
 * Custom dark navigation theme that matches our Zen palette.
 */
const ZenNavigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: Colors.dark.accent,
    background: Colors.dark.background,
    card: Colors.dark.backgroundElevated,
    text: Colors.dark.text,
    border: Colors.dark.border,
    notification: Colors.dark.accent,
  },
};

export default function RootLayout() {
  useEffect(() => {
    // Hide splash screen after layout mounts
    SplashScreen.hideAsync();
  }, []);

  return (
    <ThemeProvider value={ZenNavigationTheme}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.dark.background },
          animation: 'fade',
        }}
      />
    </ThemeProvider>
  );
}
