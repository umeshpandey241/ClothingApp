import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { CATEGORIES } from '../data/mockData';
import {
  Colors,
  FontFamily,
  FontSize,
  FontWeight,
  Spacing,
  APP_PADDING,
} from '../theme/theme';

export default function CategorySection() {
  return (
    <>
      <View style={s.sectionHeader}>
        <Text style={s.sectionTitle}>Category</Text>
        <TouchableOpacity>
          <Text style={s.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.categoryRow}
      >
        {CATEGORIES.map(cat => (
          <TouchableOpacity key={cat.id} style={s.catItem}>
            <View style={s.catIconWrap}>
              <Text style={s.catIcon}>{cat.icon}</Text>
            </View>
            <Text style={s.catLabel}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
  seeAll: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.primary,
  },
  categoryRow: { paddingHorizontal: APP_PADDING, gap: Spacing.md },
  catItem: { alignItems: 'center', gap: Spacing.sm },
  catIconWrap: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.bgWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catIcon: { fontSize: 26 },
  catLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
});
