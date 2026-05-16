import { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, FlatList,
  TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { Search, ChevronRight } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { UNIVERSITIES } from '@/constants/universities';
import { setOnboardingData } from '@/store/onboarding';

export default function UniversityScreen() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('');

  const filtered = query.length > 0
    ? UNIVERSITIES.filter(u => u.toLowerCase().includes(query.toLowerCase()))
    : UNIVERSITIES;

  const handleSelect = (uni: string) => {
    setSelected(uni);
    setQuery(uni);
  };

  const handleContinue = () => {
    if (!selected) return;
    setOnboardingData({ university: selected });
    router.push('/onboarding/profile');
  };

  const handleNotListed = () => {
    setSelected('__not_listed__');
    setOnboardingData({ university: 'Not listed' });
    router.push('/onboarding/profile');
  };

  const showDropdown = query.length > 0 && selected !== query;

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
          <Text style={styles.step}>Step 1 of 4</Text>
          <Text style={styles.title}>Which university{'\n'}do you attend?</Text>
          <Text style={styles.subtitle}>We use this to show you relevant content and deadlines.</Text>
        </View>

        <View style={styles.inputWrapper}>
          <Search size={18} color={Colors.textMuted} style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            placeholder="Search your university..."
            placeholderTextColor={Colors.textMuted}
            value={query}
            onChangeText={text => {
              setQuery(text);
              if (selected && text !== selected) setSelected('');
            }}
            autoCorrect={false}
          />
        </View>

        {showDropdown && (
          <View style={styles.dropdown}>
            {filtered.slice(0, 8).map(uni => (
              <TouchableOpacity
                key={uni}
                style={styles.dropdownItem}
                onPress={() => handleSelect(uni)}
                activeOpacity={0.7}
              >
                <Text style={styles.dropdownText}>{uni}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[styles.dropdownItem, styles.notListedItem]}
              onPress={handleNotListed}
              activeOpacity={0.7}
            >
              <Text style={styles.notListedText}>My university isn't listed</Text>
            </TouchableOpacity>
          </View>
        )}

        {!showDropdown && query.length === 0 && (
          <View style={styles.listContainer}>
            <Text style={styles.listHeader}>Popular universities</Text>
            {UNIVERSITIES.slice(0, 10).map(uni => (
              <TouchableOpacity
                key={uni}
                style={[styles.listItem, selected === uni && styles.listItemSelected]}
                onPress={() => handleSelect(uni)}
                activeOpacity={0.7}
              >
                <Text style={[styles.listItemText, selected === uni && styles.listItemTextSelected]}>
                  {uni}
                </Text>
                {selected === uni && (
                  <View style={styles.checkDot} />
                )}
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.notListedRow}
              onPress={handleNotListed}
              activeOpacity={0.7}
            >
              <Text style={styles.notListedLink}>My university isn't listed</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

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
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    paddingHorizontal: Spacing.base,
    paddingTop: 64,
    paddingBottom: 120,
  },
  header: {
    marginBottom: Spacing.xl,
  },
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
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 48,
    marginBottom: Spacing.sm,
    ...Shadow.card,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.text,
  },
  dropdown: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    overflow: 'hidden',
    ...Shadow.card,
    marginBottom: Spacing.base,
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
  notListedItem: {
    borderBottomWidth: 0,
  },
  notListedText: {
    ...Typography.bodyMedium,
    color: Colors.accent,
  },
  listContainer: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    ...Shadow.card,
  },
  listHeader: {
    ...Typography.label,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  listItemSelected: {
    backgroundColor: Colors.primaryMuted,
  },
  listItemText: {
    ...Typography.body,
    color: Colors.text,
    flex: 1,
  },
  listItemTextSelected: {
    color: Colors.primary,
    fontFamily: 'Inter-Medium',
  },
  checkDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent,
  },
  notListedRow: {
    paddingHorizontal: Spacing.base,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  notListedLink: {
    ...Typography.bodyMedium,
    color: Colors.accent,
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
    paddingVertical: Spacing.base,
    paddingBottom: 32,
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
});
