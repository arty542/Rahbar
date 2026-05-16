import { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, Platform,
} from 'react-native';
import { Search, Clock, X, BookOpen, ChevronRight, TrendingUp } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';

const RECENT_SEARCHES = [
  'fee challan submission',
  'GPA calculation',
  'course registration dates',
  'TA application',
];

const TRENDING = [
  { label: 'Fee submission deadline', category: 'Financial Aid & Fees' },
  { label: 'Internship guide 2025', category: 'Career & Internships' },
  { label: 'Attendance policy', category: 'Policies & Rules' },
  { label: 'CGPA requirements for honours', category: 'Academic Life' },
  { label: 'Scholarship application', category: 'Financial Aid & Fees' },
];

const ALL_ARTICLES = [
  { title: 'How to Calculate Your CGPA at FAST-NUCES', category: 'Academic Life', date: '2 days ago', university: 'FAST-NUCES' },
  { title: 'Course Registration Process — Complete Guide', category: 'Campus & Admin', date: '4 days ago', university: 'FAST-NUCES' },
  { title: 'Getting a TA Position: What You Need to Know', category: 'Academic Life', date: '1 week ago', university: 'FAST-NUCES' },
  { title: 'Fee Challan Submission — Step by Step', category: 'Financial Aid & Fees', date: '1 week ago', university: 'FAST-NUCES' },
  { title: 'Writing a CV as a First-Year Student', category: 'Career & Internships', date: '2 weeks ago', university: 'FAST-NUCES' },
  { title: 'Scholarships Available to Students', category: 'Financial Aid & Fees', date: '2 weeks ago', university: 'FAST-NUCES' },
  { title: 'Attendance Policy — What You Need to Know', category: 'Policies & Rules', date: '3 weeks ago', university: 'FAST-NUCES' },
  { title: 'How to Find Internships in Pakistan', category: 'Career & Internships', date: '3 weeks ago', university: 'FAST-NUCES' },
  { title: 'Counselling Services Available to Students', category: 'Mental Health & Wellbeing', date: '1 month ago', university: 'FAST-NUCES' },
  { title: 'Hostel Allocation Process', category: 'Hostel & Accommodation', date: '1 month ago', university: 'FAST-NUCES' },
  { title: 'LinkedIn Profile Checklist for Students', category: 'Career & Internships', date: '1 month ago', university: 'FAST-NUCES' },
  { title: 'Understanding Academic Integrity Rules', category: 'Policies & Rules', date: '1 month ago', university: 'FAST-NUCES' },
];

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState(RECENT_SEARCHES);
  const [isFocused, setIsFocused] = useState(false);

  const results = query.length > 1
    ? ALL_ARTICLES.filter(a =>
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const removeRecent = (item: string) => {
    setRecentSearches(prev => prev.filter(s => s !== item));
  };

  const selectSuggestion = (text: string) => {
    setQuery(text);
    if (!recentSearches.includes(text)) {
      setRecentSearches(prev => [text, ...prev].slice(0, 5));
    }
  };

  const clearQuery = () => {
    setQuery('');
  };

  const showEmpty = query.length === 0;
  const showNoResults = query.length > 1 && results.length === 0;

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.screenTitle}>Search</Text>
        <View style={styles.inputWrapper}>
          <Search size={16} color={Colors.textMuted} strokeWidth={2} />
          <TextInput
            style={styles.input}
            placeholder="Search articles, guides, policies..."
            placeholderTextColor={Colors.textMuted}
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoCorrect={false}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={clearQuery} activeOpacity={0.7}>
              <X size={16} color={Colors.textMuted} strokeWidth={2} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {showEmpty && (
          <>
            {recentSearches.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>Recent Searches</Text>
                <View style={styles.listCard}>
                  {recentSearches.map((item, idx) => (
                    <View
                      key={item}
                      style={[styles.listRow, idx === recentSearches.length - 1 && styles.listRowLast]}
                    >
                      <TouchableOpacity
                        style={styles.listRowContent}
                        onPress={() => selectSuggestion(item)}
                        activeOpacity={0.7}
                      >
                        <Clock size={14} color={Colors.textMuted} strokeWidth={1.8} />
                        <Text style={styles.listRowText}>{item}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => removeRecent(item)} activeOpacity={0.7}>
                        <X size={14} color={Colors.textMuted} strokeWidth={2} />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.section}>
              <View style={styles.sectionHeaderRow}>
                <TrendingUp size={14} color={Colors.textSecondary} strokeWidth={2} />
                <Text style={styles.sectionLabel}>Trending Now</Text>
              </View>
              <View style={styles.listCard}>
                {TRENDING.map((item, idx) => (
                  <TouchableOpacity
                    key={item.label}
                    style={[styles.listRow, idx === TRENDING.length - 1 && styles.listRowLast]}
                    onPress={() => selectSuggestion(item.label)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.listRowContent}>
                      <Text style={styles.trendingNumber}>{idx + 1}</Text>
                      <View style={styles.trendingInfo}>
                        <Text style={styles.listRowText}>{item.label}</Text>
                        <Text style={styles.trendingCategory}>{item.category}</Text>
                      </View>
                    </View>
                    <ChevronRight size={14} color={Colors.textMuted} strokeWidth={2} />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </>
        )}

        {!showEmpty && !showNoResults && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>{results.length} result{results.length !== 1 ? 's' : ''}</Text>
            <View style={styles.listCard}>
              {results.map((item, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[styles.articleRow, idx === results.length - 1 && styles.listRowLast]}
                  activeOpacity={0.7}
                >
                  <View style={styles.articleIconWrap}>
                    <BookOpen size={15} color={Colors.textMuted} strokeWidth={1.8} />
                  </View>
                  <View style={styles.articleInfo}>
                    <View style={styles.categoryTag}>
                      <Text style={styles.categoryTagText}>{item.category}</Text>
                    </View>
                    <Text style={styles.articleTitle}>{item.title}</Text>
                    <Text style={styles.articleMeta}>{item.university} · {item.date}</Text>
                  </View>
                  <ChevronRight size={14} color={Colors.textMuted} strokeWidth={2} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {showNoResults && (
          <View style={styles.emptyState}>
            <Search size={32} color={Colors.border} strokeWidth={1.5} />
            <Text style={styles.emptyTitle}>No results found</Text>
            <Text style={styles.emptyBody}>
              Try different keywords, or browse by category in the Explore tab.
            </Text>
          </View>
        )}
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
    paddingBottom: Spacing.base,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  screenTitle: {
    fontSize: 22,
    fontFamily: 'Inter-Bold',
    color: Colors.text,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 44,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.text,
  },
  scroll: { flex: 1 },
  scrollContent: {
    padding: Spacing.base,
    paddingBottom: 24,
    gap: Spacing.xl,
  },
  section: {
    gap: Spacing.sm,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionLabel: {
    ...Typography.subheading,
    color: Colors.text,
  },
  listCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    ...Shadow.card,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  listRowLast: {
    borderBottomWidth: 0,
  },
  listRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  listRowText: {
    ...Typography.body,
    color: Colors.text,
  },
  trendingNumber: {
    ...Typography.captionMedium,
    color: Colors.textMuted,
    width: 18,
  },
  trendingInfo: {
    flex: 1,
  },
  trendingCategory: {
    ...Typography.label,
    color: Colors.textMuted,
    marginTop: 2,
  },
  articleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    gap: Spacing.sm,
  },
  articleIconWrap: {
    paddingTop: 2,
  },
  articleInfo: {
    flex: 1,
    gap: 4,
  },
  categoryTag: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primaryMuted,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  categoryTagText: {
    ...Typography.label,
    color: Colors.primary,
  },
  articleTitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
    lineHeight: 20,
  },
  articleMeta: {
    ...Typography.label,
    color: Colors.textMuted,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: Spacing.md,
  },
  emptyTitle: {
    ...Typography.subheading,
    color: Colors.textSecondary,
  },
  emptyBody: {
    ...Typography.body,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: Spacing.xl,
  },
});
