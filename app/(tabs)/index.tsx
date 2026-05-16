import { useState } from 'react';
import { router } from 'expo-router';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Platform,
} from 'react-native';
import {
  X, ChevronRight, TrendingUp, Building2, Scale, Heart, Star,
  House, DollarSign, GraduationCap, Megaphone,
} from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius } from '@/constants/theme';
import { getOnboardingData } from '@/store/onboarding';
import { CATEGORY_CONTENT } from '@/constants/categoryContent';

const CATEGORIES = [
  { ...CATEGORY_CONTENT[0], Icon: GraduationCap },
  { ...CATEGORY_CONTENT[1], Icon: TrendingUp },
  { ...CATEGORY_CONTENT[2], Icon: Building2 },
  { ...CATEGORY_CONTENT[3], Icon: Scale },
  { ...CATEGORY_CONTENT[4], Icon: Heart },
  { ...CATEGORY_CONTENT[5], Icon: Star },
  { ...CATEGORY_CONTENT[6], Icon: House },
  { ...CATEGORY_CONTENT[7], Icon: DollarSign },
];

const ALERTS = [
  { id: '1', text: 'Fee submission deadline in 3 days', type: 'urgent' },
  { id: '2', text: 'Course registration opens tomorrow', type: 'info' },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);
  const data = getOnboardingData();
  const userName = 'Sara';
  const urgentAlert = ALERTS.find(a => a.type === 'urgent' && !dismissedAlerts.includes(a.id));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.uniTag} activeOpacity={0.7}>
          <Text style={styles.uniTagText} numberOfLines={1}>
            {data.university || 'FAST-NUCES, Lahore'}
          </Text>
          <ChevronRight size={14} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={styles.greetingText}>{getGreeting()}, {userName}</Text>
          <Text style={styles.semesterText}>Semester 6 · Week 11</Text>
        </View>

        {/* Urgent alert */}
        {urgentAlert && (
          <View style={styles.alertBanner}>
            <View style={styles.alertLeft}>
              <Megaphone size={15} color={Colors.warning} strokeWidth={2} />
              <Text style={styles.alertText}>{urgentAlert.text}</Text>
            </View>
            <TouchableOpacity
              style={styles.alertDismiss}
              onPress={() => setDismissedAlerts(p => [...p, urgentAlert.id])}
              activeOpacity={0.7}
            >
              <X size={14} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>
        )}

        {/* Browse by Category */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>Browse by Category</Text>
          </View>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat.slug}
                style={styles.categoryTile}
                activeOpacity={0.7}
                onPress={() => router.push(`/category/${cat.slug}`)}
              >
                <View style={styles.categoryIconWrap}>
                  <cat.Icon size={20} color={Colors.primary} strokeWidth={1.8} />
                </View>
                <Text style={styles.categoryLabel} numberOfLines={2}>{cat.label}</Text>
                <Text style={styles.categoryCount}>{cat.count} articles</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background,
  },
  uniTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
    marginRight: Spacing.md,
  },
  uniTagText: {
    ...Typography.bodyMedium,
    color: Colors.primary,
    flex: 1,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  greeting: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
    paddingBottom: 0,
  },
  greetingText: {
    fontSize: 22,
    fontFamily: 'Inter-SemiBold',
    color: Colors.text,
    marginBottom: 3,
  },
  semesterText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: Spacing.base,
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.md,
    paddingVertical: 11,
    borderRadius: Radius.md,
    backgroundColor: Colors.warningLight,
    borderLeftWidth: 3,
    borderLeftColor: Colors.warning,
  },
  alertLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  alertText: {
    ...Typography.captionMedium,
    color: Colors.warning,
    flex: 1,
  },
  alertDismiss: {
    padding: 4,
    marginLeft: Spacing.sm,
  },
  section: {
    paddingTop: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.base,
  },
  sectionLabel: {
    ...Typography.subheading,
    color: Colors.text,
  },
  viewAll: {
    ...Typography.captionMedium,
    color: Colors.accent,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.base,
    gap: Spacing.md,
  },
  categoryTile: {
    width: '47.9%',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  categoryIconWrap: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  categoryLabel: {
    ...Typography.captionMedium,
    color: Colors.text,
    lineHeight: 17,
    marginBottom: 4,
  },
  categoryCount: {
    ...Typography.label,
    color: Colors.textMuted,
  },
});
