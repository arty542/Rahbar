import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { setOnboardingData } from '@/store/onboarding';

type Choice = 'yes' | 'no' | 'prefer_not';

const OPTIONS: { value: Choice; label: string }[] = [
  { value: 'yes', label: 'Yes, I am' },
  { value: 'no', label: 'No, I am not' },
  { value: 'prefer_not', label: 'Prefer not to say' },
];

export default function FirstGenScreen() {
  const [selected, setSelected] = useState<Choice | null>(null);

  const handleContinue = () => {
    setOnboardingData({ firstGen: selected });
    router.push('/onboarding/walkthrough');
  };

  const handleSkip = () => {
    router.push('/onboarding/walkthrough');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.step}>Step 3 of 4</Text>
          <Text style={styles.title}>Is this your first time in your family attending university?</Text>
          <Text style={styles.reason}>
            This helps us prioritize content that's most useful to you. It doesn't affect what you can access.
          </Text>
        </View>

        <View style={styles.options}>
          {OPTIONS.map(opt => (
            <TouchableOpacity
              key={opt.value}
              style={[styles.option, selected === opt.value && styles.optionSelected]}
              onPress={() => setSelected(opt.value)}
              activeOpacity={0.7}
            >
              <View style={[styles.radio, selected === opt.value && styles.radioSelected]}>
                {selected === opt.value && <View style={styles.radioDot} />}
              </View>
              <Text style={[styles.optionText, selected === opt.value && styles.optionTextSelected]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueBtn, !selected && styles.continueBtnDisabled]}
          onPress={handleContinue}
          disabled={!selected}
          activeOpacity={0.85}
        >
          <Text style={[styles.continueBtnText, !selected && styles.continueBtnTextDisabled]}>
            Continue
          </Text>
          <ChevronRight size={18} color={selected ? Colors.textInverse : Colors.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip} activeOpacity={0.7}>
          <Text style={styles.skipText}>Skip this question</Text>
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
  content: {
    flex: 1,
    paddingHorizontal: Spacing.base,
    paddingTop: 64,
  },
  header: {
    marginBottom: Spacing.xxxl,
  },
  step: {
    ...Typography.label,
    color: Colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: Colors.text,
    lineHeight: 31,
    marginBottom: Spacing.md,
  },
  reason: {
    ...Typography.caption,
    color: Colors.textMuted,
    lineHeight: 19,
    fontStyle: 'italic',
  },
  options: {
    gap: Spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    ...Shadow.card,
  },
  optionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryMuted,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: Colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  optionText: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
  },
  optionTextSelected: {
    color: Colors.primary,
  },
  footer: {
    paddingHorizontal: Spacing.base,
    paddingBottom: 32,
    paddingTop: Spacing.base,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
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
