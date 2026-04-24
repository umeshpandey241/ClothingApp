import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/index';
import { FILTER_TAGS, filterProductsByTag } from '../../data/mockData';
import { ProductCard } from '../../components/ProductCard';
import {
  Colors,
  FontFamily,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  APP_PADDING,
  GRID_COLUMNS,
} from '../../theme/theme';

const { width: SCREEN_W } = Dimensions.get('window');
type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function FlashSaleSection() {
  const navigation = useNavigation<Nav>();
  const [activeTag, setActiveTag] = useState('all');
  const filteredProducts = filterProductsByTag(activeTag);

  return (
    <>
      {/* Section heading */}
      <View style={[s.sectionHeader, { marginTop: Spacing.lg }]}>
        <Text style={s.sectionTitle}>Flash Sale</Text>
      </View>

      {/* Filter tags */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.tagRow}
      >
        {FILTER_TAGS.map(tag => (
          <TouchableOpacity
            key={tag.id}
            style={[s.tag, activeTag === tag.id && s.tagActive]}
            onPress={() => setActiveTag(tag.id)}
          >
            <Text style={[s.tagText, activeTag === tag.id && s.tagTextActive]}>
              {tag.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Product grid */}
      <View style={s.grid}>
        {filteredProducts.map(product => (
          <View key={product.id} style={s.gridItem}>
            <ProductCard
              product={product}
              onPress={() =>
                navigation.navigate('ProductDetail', { id: product.id })
              }
            />
          </View>
        ))}
      </View>
    </>
  );
}

const s = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: APP_PADDING,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    fontFamily: FontFamily.display,
  },
  tagRow: {
    paddingHorizontal: APP_PADDING,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  tag: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: Radius.full,
    backgroundColor: Colors.bgWarm,
  },
  tagActive: { backgroundColor: Colors.primary },
  tagText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  tagTextActive: { color: Colors.white },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: APP_PADDING,
    gap: Spacing.md,
  },
  gridItem: {
    width:
      (SCREEN_W - APP_PADDING * 2 - Spacing.md * (GRID_COLUMNS - 1)) /
      GRID_COLUMNS,
  },
});
