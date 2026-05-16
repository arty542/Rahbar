import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import {
  Calculator, BookOpen, CreditCard, Users, Calendar, Award, Sparkles,
} from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';

const QUICK_ACCESS = [
  {
    label: 'GPA Calc',
    detail: 'Estimate semester and cumulative standing',
    Icon: Calculator,
    color: '#1A3F6F',
    tint: '#E8EFF7',
  },
  {
    label: 'Registration',
    detail: 'Course picks, add/drop, and deadlines',
    Icon: BookOpen,
    color: '#1A7F5A',
    tint: '#E6F4EF',
  },
  {
    label: 'Fee Portal',
    detail: 'Challans, dues, aid, and payment help',
    Icon: CreditCard,
    color: '#B45309',
    tint: '#FEF3C7',
  },
  {
    label: 'TA Directory',
    detail: 'Find office hours and course support',
    Icon: Users,
    color: '#0D2B4E',
    tint: '#E8EFF7',
  },
  {
    label: 'Exam Schedule',
    detail: 'Dates, rooms, and exam-day rules',
    Icon: Calendar,
    color: '#1A7F5A',
    tint: '#E6F4EF',
  },
  {
    label: 'Societies',
    detail: 'Clubs, events, teams, and leadership',
    Icon: Award,
    color: '#1A3F6F',
    tint: '#E8EFF7',
  },
];

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.screenTitle}>Explore</Text>
        <Text style={styles.screenSubtitle}>Quick tools for university life</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.featurePanel}>
          <View style={styles.featureIcon}>
            <Sparkles size={18} color={Colors.accent} strokeWidth={2} />
          </View>
          <View style={styles.featureCopy}>
            <Text style={styles.featureTitle}>Start with what you need now</Text>
            <Text style={styles.featureText}>
              Jump into the tools students check most often during the semester.
            </Text>
          </View>
        </View>

        <View style={styles.quickAccessGrid}>
          {QUICK_ACCESS.map(item => (
            <TouchableOpacity key={item.label} style={styles.quickItem} activeOpacity={0.7}>
              <View style={[styles.quickAccent, { backgroundColor: item.color }]} />
              <View style={[styles.quickIcon, { backgroundColor: item.tint }]}>
                <item.Icon size={26} color={item.color} strokeWidth={1.9} />
              </View>
              <View>
                <Text style={styles.quickLabel}>{item.label}</Text>
                <Text style={styles.quickDetail} numberOfLines={2}>{item.detail}</Text>
              </View>
            </TouchableOpacity>
          ))}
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
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.background,
  },
  screenTitle: {
    fontSize: 26,
    fontFamily: 'Inter-Bold',
    color: Colors.text,
    marginBottom: 4,
  },
  screenSubtitle: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.base,
    paddingBottom: Spacing.xl,
    gap: Spacing.xl,
  },
  featurePanel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.base,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  featureIcon: {
    width: 42,
    height: 42,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.accentLight,
  },
  featureCopy: {
    flex: 1,
  },
  featureTitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
    marginBottom: 2,
  },
  featureText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  quickItem: {
    width: '48%',
    minHeight: 166,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: Spacing.base,
    justifyContent: 'space-between',
    overflow: 'hidden',
    ...Shadow.card,
  },
  quickAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  quickIcon: {
    width: 54,
    height: 54,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: {
    ...Typography.subheading,
    color: Colors.text,
    lineHeight: 22,
    marginBottom: 5,
  },
  quickDetail: {
    ...Typography.label,
    color: Colors.textMuted,
    lineHeight: 16,
  },
});
