import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Colors, Typography, Spacing } from '@/constants/theme';
import { markSplashSeen, useOnboardingData } from '@/store/onboarding';

export default function SplashScreen() {
  const { data, ready } = useOnboardingData();

  useEffect(() => {
    if (!ready) return undefined;

    const timer = setTimeout(() => {
      markSplashSeen();
      router.replace(data.completed ? '/(tabs)' : '/onboarding/university');
    }, 1500);
    return () => clearTimeout(timer);
  }, [data.completed, ready]);

  return (
    <View style={styles.container}>
      <View style={styles.wordmark}>
        <Text style={styles.appName}>Rahbar</Text>
        <View style={styles.divider} />
        <Text style={styles.tagline}>Your university, explained.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    alignItems: 'center',
  },
  appName: {
    fontSize: 42,
    fontFamily: 'Inter-Bold',
    color: Colors.textInverse,
    letterSpacing: -0.5,
  },
  divider: {
    width: 32,
    height: 2,
    backgroundColor: Colors.accent,
    marginVertical: Spacing.md,
    borderRadius: 1,
  },
  tagline: {
    ...Typography.body,
    color: 'rgba(255,255,255,0.65)',
    letterSpacing: 0.2,
  },
});
