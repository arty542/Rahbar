import { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { PROGRAMS, STUDY_YEARS } from '@/constants/universities';
import { setOnboardingData } from '@/store/onboarding';

const PROGRAM_DEPT_MAP: Record<string, string> = {
  'BS Computer Science': 'Department of Computer Science',
  'BS Software Engineering': 'Department of Computer Science',
  'BS Electrical Engineering': 'Department of Electrical Engineering',
  'BS Mechanical Engineering': 'Department of Mechanical Engineering',
  'BS Civil Engineering': 'Department of Civil Engineering',
  'BBA (Bachelor of Business Administration)': 'School of Business',
  'BS Accounting & Finance': 'School of Business',
  'BS Economics': 'Department of Economics',
  'MBBS (Medicine)': 'Faculty of Medicine',
  'BS Psychology': 'Department of Psychology',
  'BS Mathematics': 'Department of Mathematics',
  'BS Physics': 'Department of Physics',
  'BS Chemistry': 'Department of Chemistry',
  'BS Biology': 'Department of Biology',
  'BS Mass Communication': 'Department of Media Studies',
  'BS Political Science': 'Department of Social Sciences',
  'BS Law (LLB)': 'Faculty of Law',
  'BS Architecture': 'Department of Architecture',
  'BS Data Science': 'Department of Computer Science',
  'BS Artificial Intelligence': 'Department of Computer Science',
  'BS Cyber Security': 'Department of Computer Science',
  'BS Bioinformatics': 'Department of Biosciences',
  'BS Environmental Science': 'Department of Environmental Sciences',
  'BS English Literature': 'Department of Humanities',
  'MS Computer Science': 'Department of Computer Science',
  'MS Business Administration (MBA)': 'School of Business',
  'MS Electrical Engineering': 'Department of Electrical Engineering',
  'PhD Computer Science': 'Department of Computer Science',
};

export default function ProfileScreen() {
  const [year, setYear] = useState('');
  const [programQuery, setProgramQuery] = useState('');
  const [program, setProgram] = useState('');
  const [department, setDepartment] = useState('');
  const [showProgramDropdown, setShowProgramDropdown] = useState(false);

  const filteredPrograms = programQuery.length > 1
    ? PROGRAMS.filter(p => p.toLowerCase().includes(programQuery.toLowerCase()))
    : [];

  const selectProgram = (p: string) => {
    setProgram(p);
    setProgramQuery(p);
    setDepartment(PROGRAM_DEPT_MAP[p] || '');
    setShowProgramDropdown(false);
  };

  const canContinue = year && program;

  const handleContinue = () => {
    setOnboardingData({ year, program, department });
    router.push('/onboarding/first-gen');
  };

  const handleSkip = () => {
    router.push('/onboarding/first-gen');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.step}>Step 2 of 4</Text>
          <Text style={styles.title}>Tell us about{'\n'}yourself</Text>
          <Text style={styles.subtitle}>This helps us surface the right content for your stage.</Text>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Year of Study</Text>
          <View style={styles.yearRow}>
            {STUDY_YEARS.map(y => (
              <TouchableOpacity
                key={y}
                style={[styles.yearPill, year === y && styles.yearPillSelected]}
                onPress={() => setYear(y)}
                activeOpacity={0.7}
              >
                <Text style={[styles.yearPillText, year === y && styles.yearPillTextSelected]}>
                  {y}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Program</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="e.g. BS Computer Science"
              placeholderTextColor={Colors.textMuted}
              value={programQuery}
              onChangeText={text => {
                setProgramQuery(text);
                setProgram('');
                setShowProgramDropdown(text.length > 1);
              }}
              onFocus={() => setShowProgramDropdown(programQuery.length > 1)}
              autoCorrect={false}
            />
          </View>
          {showProgramDropdown && filteredPrograms.length > 0 && (
            <View style={styles.dropdown}>
              {filteredPrograms.slice(0, 6).map(p => (
                <TouchableOpacity
                  key={p}
                  style={styles.dropdownItem}
                  onPress={() => selectProgram(p)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.dropdownText}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Department</Text>
          <View style={[styles.inputWrapper, styles.inputReadonly]}>
            <Text style={[styles.input, !department && styles.inputPlaceholder]}>
              {department || 'Auto-populated from program'}
            </Text>
          </View>
          <Text style={styles.helperText}>Auto-populated based on your program selection.</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueBtn, !canContinue && styles.continueBtnDisabled]}
          onPress={handleContinue}
          disabled={!canContinue}
          activeOpacity={0.85}
        >
          <Text style={[styles.continueBtnText, !canContinue && styles.continueBtnTextDisabled]}>
            Continue
          </Text>
          <ChevronRight size={18} color={canContinue ? Colors.textInverse : Colors.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip} activeOpacity={0.7}>
          <Text style={styles.skipText}>Skip for now</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: {
    paddingHorizontal: Spacing.base,
    paddingTop: 64,
    paddingBottom: 140,
  },
  header: { marginBottom: Spacing.xl },
  step: {
    ...Typography.label,
    color: Colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: Colors.text,
    lineHeight: 34,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  fieldGroup: { marginBottom: Spacing.xl },
  fieldLabel: {
    ...Typography.captionMedium,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: Spacing.sm,
  },
  yearRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  yearPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 9,
    borderRadius: Radius.pill,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  yearPillSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryMuted,
  },
  yearPillText: {
    ...Typography.captionMedium,
    color: Colors.textSecondary,
  },
  yearPillTextSelected: {
    color: Colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
  inputWrapper: {
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 48,
    justifyContent: 'center',
    ...Shadow.card,
  },
  inputReadonly: {
    backgroundColor: Colors.borderLight,
    borderColor: Colors.border,
  },
  input: {
    ...Typography.body,
    color: Colors.text,
  },
  inputPlaceholder: {
    color: Colors.textMuted,
  },
  dropdown: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    overflow: 'hidden',
    marginTop: 4,
    ...Shadow.card,
  },
  dropdownItem: {
    paddingHorizontal: Spacing.base,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  dropdownText: {
    ...Typography.body,
    color: Colors.text,
  },
  helperText: {
    ...Typography.label,
    color: Colors.textMuted,
    marginTop: 6,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
    paddingBottom: 32,
    gap: Spacing.sm,
  },
  continueBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
  continueBtnDisabled: {
    backgroundColor: Colors.borderLight,
  },
  continueBtnText: {
    ...Typography.subheading,
    color: Colors.textInverse,
  },
  continueBtnTextDisabled: {
    color: Colors.textMuted,
  },
  skipBtn: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  skipText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
});
