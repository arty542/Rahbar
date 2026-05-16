import { Stack, router, useLocalSearchParams } from 'expo-router';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import {
  ArrowLeft, CalendarDays, MapPin, ChevronRight, ExternalLink,
} from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { getCategoryContent, type CategoryItem, type CategorySection } from '@/constants/categoryContent';

function sectionIcon(kind: CategorySection['kind']) {
  if (kind === 'contacts') return MapPin;
  if (kind === 'events' || kind === 'banners') return CalendarDays;
  if (kind === 'resources') return ExternalLink;
  return ChevronRight;
}

function ItemCard({ item, kind }: { item: CategoryItem; kind: CategorySection['kind'] }) {
  const Icon = sectionIcon(kind);
  const isBanner = kind === 'banners' || kind === 'events';

  return (
    <TouchableOpacity
      style={[styles.itemCard, isBanner && styles.bannerCard]}
      activeOpacity={0.75}
    >
      <View style={styles.itemHeader}>
        <View style={[styles.itemIcon, isBanner && styles.bannerIcon]}>
          <Icon size={16} color={isBanner ? Colors.warning : Colors.primary} strokeWidth={2} />
        </View>
        {item.tag && (
          <View style={[styles.tag, isBanner && styles.bannerTag]}>
            <Text style={[styles.tagText, isBanner && styles.bannerTagText]}>{item.tag}</Text>
          </View>
        )}
      </View>
      <Text style={styles.itemTitle}>{item.title}</Text>
      {item.meta && <Text style={styles.itemMeta}>{item.meta}</Text>}
      {item.detail && <Text style={styles.itemDetail}>{item.detail}</Text>}
    </TouchableOpacity>
  );
}

export default function CategoryDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const category = getCategoryContent(slug);

  if (!category) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()} activeOpacity={0.7}>
            <ArrowLeft size={20} color={Colors.text} strokeWidth={2} />
          </TouchableOpacity>
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Category not found</Text>
          <Text style={styles.emptyText}>This section may have moved.</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()} activeOpacity={0.7}>
          <ArrowLeft size={20} color={Colors.text} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.kicker}>{category.count} resources</Text>
          <Text style={styles.title}>{category.label}</Text>
          <Text style={styles.summary}>{category.summary}</Text>
        </View>

        {category.sections.map(section => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.itemList}>
              {section.items.map(item => (
                <ItemCard key={`${section.title}-${item.title}`} item={item} kind={section.kind} />
              ))}
            </View>
          </View>
        ))}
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
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  hero: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
  },
  kicker: {
    ...Typography.label,
    color: Colors.accent,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    lineHeight: 34,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  summary: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  section: {
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.subheading,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  itemList: {
    gap: Spacing.md,
  },
  itemCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: Spacing.base,
  },
  bannerCard: {
    borderColor: Colors.warningLight,
    ...Shadow.card,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  itemIcon: {
    width: 34,
    height: 34,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryMuted,
  },
  bannerIcon: {
    backgroundColor: Colors.warningLight,
  },
  tag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primaryMuted,
  },
  bannerTag: {
    backgroundColor: Colors.warningLight,
  },
  tagText: {
    ...Typography.label,
    color: Colors.primary,
  },
  bannerTagText: {
    color: Colors.warning,
  },
  itemTitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
    marginBottom: 3,
  },
  itemMeta: {
    ...Typography.captionMedium,
    color: Colors.accent,
    marginBottom: 6,
  },
  itemDetail: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  emptyTitle: {
    ...Typography.heading,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  emptyText: {
    ...Typography.body,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
