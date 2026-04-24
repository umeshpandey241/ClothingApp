import React, { useState, useRef, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Image,
  SafeAreaView,
  StatusBar,
  Animated,
  Platform,
  Dimensions,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { PRODUCTS, FILTER_TAGS, getDiscountPercent } from '../../data/mockData';
import type { Product, FilterTag } from '../../types/types';

import {
  Colors,
  FontFamily,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  Shadow,
  APP_PADDING,
  GRID_COLUMNS,
  SCROLL_PADDING_BOTTOM,
  MAX_CONTENT_WIDTH,
  isTablet,
  rs,
} from '../../theme/theme';

// ─── Layout constants (computed once at module load, same pattern as theme) ───

const { width: SCREEN_W } = Dimensions.get('window');
const CONTENT_W = Math.min(SCREEN_W, MAX_CONTENT_WIDTH);
const CARD_GAP = isTablet ? Spacing.md : Spacing.sm;
// Explicit pixel width so every card is identical — no flex surprises
const CARD_WIDTH =
  (CONTENT_W - APP_PADDING * 2 - CARD_GAP * (GRID_COLUMNS - 1)) / GRID_COLUMNS;

// ─── Seed recent searches ─────────────────────────────────────────────────────

const INITIAL_RECENT: string[] = PRODUCTS.slice(0, 8).map(p => p.name);

// ─── Search helper ────────────────────────────────────────────────────────────

function searchProducts(query: string, tagId: string): Product[] {
  const q = query.trim().toLowerCase();

  let pool =
    tagId === 'all' || !q
      ? PRODUCTS
      : PRODUCTS.filter(p => {
          switch (tagId) {
            case 'newest':
              return p.isNew;
            case 'popular':
              return p.rating >= 4.7;
            case 'men':
              return p.gender === 'men';
            case 'women':
              return p.gender === 'women';
            default:
              return true;
          }
        });

  if (!q) return pool;
  return pool.filter(
    p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.styleLabel?.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q),
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <View style={styles.ratingRow}>
    <MaterialCommunityIcons name="star" size={rs(12)} color={Colors.star} />
    <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
  </View>
);

// ─── Product Card ─────────────────────────────────────────────────────────────

const ProductCard: React.FC<{
  item: Product;
  onWishlist: (id: string) => void;
  wishlisted: boolean;
  onPress: (item: Product) => void;
}> = ({ item, onWishlist, wishlisted, onPress }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const pct = getDiscountPercent(item);

  const animateHeart = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.4,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1.0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    onWishlist(item.id);
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(item)}
      activeOpacity={0.9}
    >
      {/* ── Image area ── */}
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: item.images[0] }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
        />

        {/* Badge — discount wins over NEW */}
        {pct ? (
          <View style={styles.discountBadge}>
            <Text style={styles.badgeText}>-{pct}%</Text>
          </View>
        ) : item.isNew ? (
          <View style={styles.newBadge}>
            <Text style={styles.badgeText}>NEW</Text>
          </View>
        ) : null}

        {/* Heart */}
        <TouchableOpacity
          style={styles.heartBtn}
          onPress={animateHeart}
          activeOpacity={0.8}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Animated.View style={{ transform: [{ scale }] }}>
            <MaterialCommunityIcons
              name={wishlisted ? 'heart' : 'heart-outline'}
              size={rs(16)}
              color={wishlisted ? Colors.danger : Colors.white}
            />
          </Animated.View>
        </TouchableOpacity>
      </View>

      {/* ── Text body ── */}
      <View style={styles.cardBody}>
        {!!item.styleLabel && (
          <Text style={styles.cardStyle} numberOfLines={1}>
            {item.styleLabel}
          </Text>
        )}
        <Text style={styles.cardName} numberOfLines={2}>
          {item.name}
        </Text>
        <View style={styles.cardMeta}>
          <StarRating rating={item.rating} />
          <View style={styles.priceBlock}>
            {!!item.originalPrice && (
              <Text style={styles.originalPrice}>
                ${item.originalPrice.toFixed(2)}
              </Text>
            )}
            <Text style={styles.cardPrice}>${item.price.toFixed(2)}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// ─── Filter Pills ─────────────────────────────────────────────────────────────

const FilterPills: React.FC<{
  tags: FilterTag[];
  active: string;
  onSelect: (id: string) => void;
}> = ({ tags, active, onSelect }) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.pillRow}
    keyboardShouldPersistTaps="handled"
  >
    {tags.map(tag => {
      const on = tag.id === active;
      return (
        <TouchableOpacity
          key={tag.id}
          style={[styles.pill, on && styles.pillOn]}
          onPress={() => onSelect(tag.id)}
          activeOpacity={0.75}
        >
          <Text style={[styles.pillText, on && styles.pillTextOn]}>
            {tag.label}
          </Text>
        </TouchableOpacity>
      );
    })}
  </ScrollView>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────

const SearchScreen: React.FC<{ navigation?: any }> = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('all');
  const [recentSearches, setRecentSearches] =
    useState<string[]>(INITIAL_RECENT);
  const [wishlist, setWishlist] = useState<Set<string>>(
    () => new Set(PRODUCTS.filter(p => p.isFavorite).map(p => p.id)),
  );
  const inputRef = useRef<TextInput>(null);

  const results = useMemo(
    () => searchProducts(query, activeTag),
    [query, activeTag],
  );
  const showRecent = query.trim() === '';

  /* ── Handlers ── */

  const handleSubmit = () => {
    const t = query.trim();
    if (!t) return;
    setRecentSearches(prev =>
      [t, ...prev.filter(s => s.toLowerCase() !== t.toLowerCase())].slice(
        0,
        15,
      ),
    );
  };

  const handleChangeText = (text: string) => {
    setQuery(text);
    if (activeTag !== 'all') setActiveTag('all');
  };

  const removeRecent = (term: string) =>
    setRecentSearches(prev => prev.filter(s => s !== term));
  const clearAll = () => setRecentSearches([]);
  const selectRecent = (term: string) => {
    setQuery(term);
    inputRef.current?.blur();
  };

  const toggleWishlist = useCallback((id: string) => {
    setWishlist(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const handleProductPress = useCallback(
    (item: Product) =>
      navigation?.navigate('ProductDetail', { productId: item.id }),
    [navigation],
  );

  /* ── Render ── */

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation?.goBack()}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={rs(20)}
            color={Colors.textPrimary}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
        {/* Invisible spacer — keeps title centred */}
        <View style={styles.backBtn} />
      </View>

      {/* Search box */}
      <View style={styles.searchBox}>
        <MaterialCommunityIcons
          name="magnify"
          size={rs(19)}
          color={Colors.textMuted}
        />
        <TextInput
          ref={inputRef}
          style={styles.searchInput}
          placeholder="Search products, styles…"
          placeholderTextColor={Colors.textMuted}
          value={query}
          onChangeText={handleChangeText}
          onSubmitEditing={handleSubmit}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          clearButtonMode="while-editing"
          autoFocus
        />
        {query.length > 0 && Platform.OS === 'android' && (
          <TouchableOpacity
            onPress={() => setQuery('')}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <MaterialCommunityIcons
              name="close-circle"
              size={rs(18)}
              color={Colors.textMuted}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Body */}
      {showRecent ? (
        /* ── Recent searches ── */
        <ScrollView
          style={styles.flex1}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.recentScroll}
        >
          <View style={styles.recentHeader}>
            <Text style={styles.recentTitle}>Recent</Text>
            <TouchableOpacity onPress={clearAll} activeOpacity={0.7}>
              <Text style={styles.clearAll}>Clear All</Text>
            </TouchableOpacity>
          </View>

          {recentSearches.map((term, i) => (
            <View key={`${term}-${i}`} style={styles.recentRow}>
              <TouchableOpacity
                style={styles.recentLeft}
                onPress={() => selectRecent(term)}
                activeOpacity={0.6}
              >
                <View style={styles.recentIcon}>
                  <MaterialCommunityIcons
                    name="history"
                    size={rs(14)}
                    color={Colors.textMuted}
                  />
                </View>
                <Text style={styles.recentText} numberOfLines={1}>
                  {term}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => removeRecent(term)}
                hitSlop={{ top: 10, bottom: 10, left: 12, right: 12 }}
                activeOpacity={0.6}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={rs(15)}
                  color={Colors.textMuted}
                />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      ) : (
        <FlatList
          data={results}
          keyExtractor={item => item.id}
          numColumns={GRID_COLUMNS}
          key={`grid-${GRID_COLUMNS}`}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={
            GRID_COLUMNS > 1 ? styles.columnWrapper : undefined
          }
          ItemSeparatorComponent={() => <View style={{ height: CARD_GAP }} />}
          // FIX: pills + count row scroll with the list — no orphaned whitespace
          ListHeaderComponent={
            <>
              <FilterPills
                tags={FILTER_TAGS}
                active={activeTag}
                onSelect={setActiveTag}
              />
              <View style={styles.resultsRow}>
                <Text style={styles.resultsLabel}>
                  Results for <Text style={styles.resultsQuery}>"{query}"</Text>
                </Text>
                <View style={styles.countBadge}>
                  <Text style={styles.countText}>{results.length} found</Text>
                </View>
              </View>
            </>
          }
          renderItem={({ item }) => (
            <ProductCard
              item={item}
              wishlisted={wishlist.has(item.id)}
              onWishlist={toggleWishlist}
              onPress={handleProductPress}
            />
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <View style={styles.emptyIcon}>
                <MaterialCommunityIcons
                  name="magnify-close"
                  size={rs(36)}
                  color={Colors.textMuted}
                />
              </View>
              <Text style={styles.emptyTitle}>No results for "{query}"</Text>
              <Text style={styles.emptySub}>
                Try a different keyword or filter
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default SearchScreen;

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  flex1: { flex: 1 },

  // ── Header ──────────────────────────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: APP_PADDING,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  backBtn: {
    width: rs(38),
    height: rs(38),
    borderRadius: Radius.full,
    backgroundColor: Colors.bgWarm,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    fontFamily: FontFamily.body,
    color: Colors.textPrimary,
  },

  // ── Search box ───────────────────────────────────────────────────────────────
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + rs(2),
    marginHorizontal: APP_PADDING,
    marginBottom: Spacing.md,
    backgroundColor: Colors.bgWarm,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    height: rs(50),
    borderWidth: 1.5,
    borderColor: Colors.border,
    ...Shadow.card,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: FontSize.base,
    fontFamily: FontFamily.body,
    color: Colors.textPrimary,
    paddingVertical: 0, // critical on Android to prevent extra height
  },

  // ── Filter pills ─────────────────────────────────────────────────────────────
  pillRow: {
    paddingHorizontal: APP_PADDING,
    paddingBottom: Spacing.md,
    flexDirection: 'row',
    gap: Spacing.xs + rs(2),
  },
  pill: {
    height: rs(36),
    paddingHorizontal: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Radius.full,
    backgroundColor: Colors.bgWarm,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  pillOn: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  pillText: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.body,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
    includeFontPadding: false, // Android: removes extra vertical padding inside text
  },
  pillTextOn: {
    color: Colors.white,
    fontWeight: FontWeight.semibold,
  },

  // ── Recent ───────────────────────────────────────────────────────────────────
  recentScroll: {
    paddingHorizontal: APP_PADDING,
    paddingBottom: SCROLL_PADDING_BOTTOM,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  recentTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    fontFamily: FontFamily.body,
    color: Colors.textPrimary,
  },
  clearAll: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    fontFamily: FontFamily.body,
    color: Colors.accent,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm + rs(2),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  recentLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingRight: Spacing.sm,
  },
  recentIcon: {
    width: rs(30),
    height: rs(30),
    borderRadius: Radius.full,
    backgroundColor: Colors.bgWarm,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentText: {
    flex: 1,
    fontSize: FontSize.base,
    fontFamily: FontFamily.body,
    color: Colors.textSecondary,
  },

  // ── Results header ────────────────────────────────────────────────────────────
  resultsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: APP_PADDING,
    marginBottom: Spacing.md,
  },
  resultsLabel: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.body,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  resultsQuery: {
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  countBadge: {
    backgroundColor: Colors.bgWarm,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm + rs(2),
    paddingVertical: rs(4),
    borderWidth: 1,
    borderColor: Colors.border,
  },
  countText: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.body,
    fontWeight: FontWeight.medium,
    color: Colors.textMuted,
    includeFontPadding: false,
  },

  // ── FlatList layout ───────────────────────────────────────────────────────────
  listContent: {
    paddingHorizontal: APP_PADDING,
    paddingBottom: SCROLL_PADDING_BOTTOM,
  },
  columnWrapper: {
    // gap between columns only — vertical gap handled by ItemSeparatorComponent
    gap: CARD_GAP,
  },

  // ── Product card ──────────────────────────────────────────────────────────────
  card: {
    // Explicit width — never rely on flex stretching in a grid
    width: CARD_WIDTH,
    borderRadius: Radius.lg,
    backgroundColor: Colors.bgCard,
    overflow: 'hidden',
    ...Shadow.card,
  },
  imageWrapper: {
    width: CARD_WIDTH,
    // aspectRatio drives height — no hard-coded numbers needed
    aspectRatio: 3 / 4,
  },
  discountBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.danger,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.xs + rs(2),
    paddingVertical: rs(3),
  },
  newBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.xs + rs(2),
    paddingVertical: rs(3),
  },
  badgeText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    fontFamily: FontFamily.body,
    color: Colors.white,
    includeFontPadding: false,
  },
  heartBtn: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: rs(28),
    height: rs(28),
    borderRadius: Radius.full,
    backgroundColor: 'rgba(0,0,0,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    paddingHorizontal: Spacing.sm + rs(2),
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.sm + rs(2),
    gap: rs(3),
  },
  cardStyle: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.body,
    fontWeight: FontWeight.medium,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    includeFontPadding: false,
  },
  cardName: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    fontFamily: FontFamily.body,
    color: Colors.textPrimary,
    lineHeight: FontSize.sm * 1.4,
  },
  cardMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: rs(2),
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rs(3),
  },
  ratingText: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.body,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
    includeFontPadding: false,
  },
  priceBlock: {
    alignItems: 'flex-end',
    gap: rs(1),
  },
  originalPrice: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.body,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
    includeFontPadding: false,
  },
  cardPrice: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    fontFamily: FontFamily.body,
    color: Colors.textPrimary,
    includeFontPadding: false,
  },

  // ── Empty state ───────────────────────────────────────────────────────────────
  empty: {
    flex: 1,
    alignItems: 'center',
    paddingTop: rs(72),
    gap: Spacing.sm,
  },
  emptyIcon: {
    width: rs(76),
    height: rs(76),
    borderRadius: Radius.full,
    backgroundColor: Colors.bgWarm,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  emptyTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    fontFamily: FontFamily.body,
    color: Colors.textSecondary,
  },
  emptySub: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.body,
    color: Colors.textMuted,
  },
});
