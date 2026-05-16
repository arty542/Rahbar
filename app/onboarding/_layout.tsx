import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="splash" />
      <Stack.Screen name="university" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="first-gen" />
      <Stack.Screen name="walkthrough" />
    </Stack>
  );
}
