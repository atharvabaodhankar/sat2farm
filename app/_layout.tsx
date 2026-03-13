import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from '../store/authStore';
import { useEffect, useState } from 'react';
import { getToken } from '../services/storage/authStorage';
import { Colors } from '../constants/colors';

const queryClient = new QueryClient();

export default function RootLayout() {
  const { login } = useAuthStore();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const checkToken = async () => {
      const token = await getToken();
      if (token) {
        // Hydrate store from cached token, optionally validate token or fetch user details here
        // Using mock user for now
        await login({ id: 'user_1', name: 'Demo Farmer' }, token);
      }
      setIsReady(true);
    };

    checkToken();
  }, []);

  if (!isReady) {
    return null; // Can render a splash screen here
  }

  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={{ colors: { primary: Colors.primary } }}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </PaperProvider>
    </QueryClientProvider>
  );
}
