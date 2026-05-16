import { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions,
  NativeScrollEvent, NativeSyntheticEvent,
} from 'react-native';
import { router } from 'expo-router';
import { Search, Bell, Users } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius } from '@/constants/theme';
import { setOnboardingData } from '@/store/onboarding';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const PANELS = [
  {
    Icon: Search,
    title: 'Find anything about\nyour university',
    body: 'Policies, processes, contacts, and deadlines — all in one place, organized the way students actually look for things.',
  },
  {
    Icon: Bell,
    title: 'Stay ahead of deadlines\nand policies',
    body: 'Fee challan dates, course registration windows, academic calendar events — we surface what matters before it\'s too late.',
  },
  {
    Icon: Users,
    title: 'Guided by students\nwho\'ve been there',
    body: 'Senior students share real advice on navigating university. Practical, verified, and updated regularly.',
  },
];

export default function WalkthroughScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setActiveIndex(idx);
  };

  const handleGetStarted = () => {
    setOnboardingData({ completed: true });
    router.replace('/(tabs)');
  };

  const isLast = activeIndex === PANELS.length - 1;

  const goNext = () => {
    if (isLast) {
      handleGetStarted();
    } else {
      scrollRef.current?.scrollTo({ x: (activeIndex + 1) * SCREEN_WIDTH, animated: true });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.stepRow}>
        <Text style={styles.step}>Step 4 of 4</Text>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        style={styles.slider}
      >
        {PANELS.map((panel, idx) => (
          <View key={idx} style={[styles.panel, { width: SCREEN_WIDTH }]}>
            <View style={styles.iconWrap}>
              <panel.Icon size={32} color={Colors.accent} strokeWidth={1.5} />
            </View>
            <Text style={styles.panelTitle}>{panel.title}</Text>
            <Text style={styles.panelBody}>{panel.body}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {PANELS.map((_, idx) => (
            <View
              key={idx}
              style={[styles.dot, idx === activeIndex && styles.dotActive]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.continueBtn}
          onPress={goNext}
          activeOpacity={0.85}
        >
          <Text style={styles.continueBtnText}>
            {isLast ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  stepRow: {
    paddingHorizontal: Spacing.base,
    paddingTop: 64,
    paddingBottom: Spacing.base,
  },
  step: {
    ...Typography.label,
    color: Colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  slider: {
    flex: 1,
  },
  panel: {
    paddingHorizontal: Spacing.xl,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingBottom: 80,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: Colors.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  panelTitle: {
    fontSize: 26,
    fontFamily: 'Inter-Bold',
    color: Colors.text,
    lineHeight: 32,
    marginBottom: Spacing.base,
  },
  panelBody: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: Spacing.base,
    paddingBottom: 40,
    paddingTop: Spacing.base,
    gap: Spacing.lg,
    alignItems: 'center',
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.border,
  },
  dotActive: {
    width: 20,
    backgroundColor: Colors.primary,
  },
  continueBtn: {
    width: '100%',
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueBtnText: {
    ...Typography.subheading,
    color: Colors.textInverse,
  },
});
