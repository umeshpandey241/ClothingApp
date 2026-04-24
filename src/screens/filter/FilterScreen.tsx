import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  Shadow,
  APP_PADDING,
} from '../../theme/theme';
import PageHeader from '../../components/PageHeader';
import PricingRangeSlider from '../../components/PriceRange';

const BRANDS = ['All', 'Nike', 'Adidas', 'Puma', 'Reebok', 'Zara', 'H&M'];
const GENDERS = ['All', 'Men', 'Women'];
const SORTS = ['Most Recent', 'Popular', 'Price High', 'Price Low'];
const RATINGS = [
  { label: '4.5 and above', min: 4.5 },
  { label: '4.0 - 4.5', min: 4.0 },
  { label: '3.5 - 4.0', min: 3.5 },
  { label: '3.0 - 3.5', min: 3.0 },
  { label: '2.5 - 3.0', min: 2.5 },
];

function Chips({
  options,
  value,
  onSelect,
}: {
  options: string[];
  value: string;
  onSelect: (v: string) => void;
}) {
  return (
    <View style={fs.chips}>
      {options.map(opt => (
        <TouchableOpacity
          key={opt}
          style={[fs.chip, value === opt && fs.chipActive]}
          onPress={() => onSelect(opt)}
          activeOpacity={0.8}
        >
          <Text style={[fs.chipTxt, value === opt && fs.chipTxtActive]}>
            {opt}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default function FilterScreen() {
  const navigation = useNavigation<any>();
  const [brand, setBrand] = useState('All');
  const [gender, setGender] = useState('All');
  const [sort, setSort] = useState('Popular');
  const [minP, setMinP] = useState(2);
  const [maxP, setMaxP] = useState(150);
  console.log(minP, maxP)
  const [rating, setRating] = useState<number | null>(null);

  const handleReset = () => {
    setBrand('All');
    setGender('All');
    setSort('Popular');
    setMinP(2);
    setMaxP(150);
    setRating(null);
  };

  return (
    <View style={fs.page}>
      <PageHeader title="Filter" />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={fs.secTitle}>Brands</Text>
        <Chips options={BRANDS} value={brand} onSelect={setBrand} />
        <Text style={fs.secTitle}>Gender</Text>
        <Chips options={GENDERS} value={gender} onSelect={setGender} />
        <Text style={fs.secTitle}>Sort by</Text>
        <Chips options={SORTS} value={sort} onSelect={setSort} />

        <PricingRangeSlider />

        <Text style={fs.secTitle}>Reviews</Text>
        {RATINGS.map(r => {
          const selected = rating === r.min;
          return (
            <TouchableOpacity
              key={r.min}
              style={fs.ratingRow}
              onPress={() => setRating(selected ? null : r.min)}
              activeOpacity={0.8}
            >
              <View style={fs.starsRow}>
                {[1, 2, 3, 4, 5].map(i => (
                  <Text
                    key={i}
                    style={[fs.star, i <= Math.floor(r.min) && fs.starFilled]}
                  >
                    ★
                  </Text>
                ))}
              </View>
              <Text style={fs.ratingLabel}>{r.label}</Text>
              <View style={[fs.radio, selected && fs.radioActive]}>
                {selected && <View style={fs.radioInner} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={fs.footer}>
        <TouchableOpacity
          style={fs.resetBtn}
          onPress={handleReset}
          activeOpacity={0.8}
        >
          <Text style={fs.resetTxt}>Reset Filter</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={fs.applyBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.85}
        >
          <Text style={fs.applyTxt}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const fs = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },
  secTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipTxt: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  chipTxtActive: { color: Colors.white },
  priceLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  priceVal: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
  },
  rangeBar: {
    height: 20,
    justifyContent: 'center',
    marginVertical: 10,
  },

  rangeTrack: {
    height: 4,
    backgroundColor: '#ddd',
    borderRadius: 2,
    position: 'absolute',
    width: '100%',
  },

  rangeActive: {
    position: 'absolute',
    height: 4,
    backgroundColor: '#000', // or your theme color
    borderRadius: 2,
  },
  tickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  tick: { fontSize: FontSize.xs, color: Colors.textMuted },
  tickActive: { color: Colors.primary, fontWeight: FontWeight.semibold },
  priceButtons: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  priceBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  priceBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  priceBtnTxt: { fontSize: FontSize.xs, color: Colors.textSecondary },
  priceBtnTxtActive: { color: Colors.white },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  starsRow: { flexDirection: 'row' },
  star: { fontSize: 16, color: Colors.border },
  starFilled: { color: Colors.star },
  ratingLabel: { flex: 1, fontSize: FontSize.sm, color: Colors.textPrimary },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: Colors.primary },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  footer: {
    flexDirection: 'row',
    gap: Spacing.md,
    padding: APP_PADDING,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
  resetBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: Radius.full,
    backgroundColor: Colors.bgWarm,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  resetTxt: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.textSecondary,
  },
  applyBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    ...Shadow.button,
  },
  applyTxt: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.white,
  },
});
