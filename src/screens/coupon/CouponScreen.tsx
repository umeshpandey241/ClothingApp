import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Clipboard,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COUPONS } from '../../data/mockData';
import type { Coupon } from '../../types/types';
// import { PageHeader } from '../components/layout/PageHeader';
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

export default function CouponScreen() {
  const [copiedIds, setCopiedIds] = useState<Set<string>>(new Set());

  const handleCopy = (coupon: Coupon) => {
    Clipboard.setString(coupon.code);
    setCopiedIds(prev => new Set([...prev, coupon.id]));
    setTimeout(() => {
      setCopiedIds(prev => {
        const n = new Set(prev);
        n.delete(coupon.id);
        return n;
      });
    }, 3000);
  };

  return (
    <View style={s.page}>
      <PageHeader title="Coupon" />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={s.sectionTitle}>Best offers for you</Text>

        {COUPONS.map(coupon => {
          const isCopied = copiedIds.has(coupon.id);
          return (
            <View key={coupon.id} style={s.card}>
              {/* Notch dots */}
              <View style={[s.notch, s.notchLeft]} />
              <View style={[s.notch, s.notchRight]} />

              {/* Top section */}
              <View style={s.cardTop}>
                <Text style={s.code}>{coupon.code}</Text>
                <Text style={s.subtitle}>{coupon.subtitle}</Text>
                <View style={s.descRow}>
                  <MaterialCommunityIcons
                    name="check-decagram"
                    size={16}
                    color={Colors.primary}
                  />
                  <Text style={s.desc}>{coupon.description}</Text>
                </View>
              </View>

              {/* Dashed separator */}
              <View style={s.dashed} />

              {/* Copy button */}
              <TouchableOpacity
                style={s.copyBtn}
                onPress={() => !isCopied && handleCopy(coupon)}
                disabled={isCopied}
                activeOpacity={0.75}
              >
                <Text style={[s.copyTxt, isCopied && s.copyTxtDone]}>
                  {isCopied ? '✓  COPIED!' : 'COPY CODE'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },
  sectionTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginVertical: Spacing.md,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    marginBottom: Spacing.md,
    overflow: 'hidden',
    ...Shadow.card,
    position: 'relative',
  },
  notch: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.bg,
    top: '50%',
    marginTop: -10,
    zIndex: 2,
  },
  notchLeft: { left: -10 },
  notchRight: { right: -10 },
  cardTop: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  code: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  descRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  desc: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.primary,
  },
  dashed: {
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.border,
    marginHorizontal: Spacing.sm,
  },
  copyBtn: { paddingVertical: 12, alignItems: 'center' },
  copyTxt: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
    letterSpacing: 1.2,
  },
  copyTxtDone: { color: Colors.textMuted },
});
