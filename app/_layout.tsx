import { Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
  return (
    // This is the root layout for the app.
    // It includes the main layout for the tabs and the stack for individual screens.
    // The tabs layout is defined in app/(tabs)/_layout.tsx.
    // The stack layout is defined here, which allows for navigation between screens.
    // The stack includes the tabs layout and a screen for movie details.
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="movie/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
