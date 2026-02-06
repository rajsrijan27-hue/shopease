import { Stack } from 'expo-router';
import { AuthProvider } from '../context/AuthContext';
import { BannerProvider } from '../context/BannerContext';
import TopBanner from '../components/TopBanner';
import { useBanner } from '../context/BannerContext';

function Shell({ children }: { children: React.ReactNode }) {
  const { message } = useBanner();
  return (
    <>
      <TopBanner message={message} />
      {children}
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <BannerProvider>
        <Shell>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="login" />
            <Stack.Screen name="(tabs)" />
          </Stack>
        </Shell>
      </BannerProvider>
    </AuthProvider>
  );
}
