import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  StyleSheet,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getOrderById } from '../../data/mockData';
import { useCurrency } from '../../context/CurrencyContext';
import {
  Colors,
  FontFamily,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  Shadow,
  APP_PADDING,
} from '../../theme/theme';
import PageHeader from '../../components/PageHeader';

export default function ReviewScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { format } = useCurrency();
  const order = getOrderById(route.params?.orderId) ?? getOrderById('o7');

  const [rating, setRating] = useState(4);
  const [hovered, setHovered] = useState(0);
  const [body, setBody] = useState('');

  const canSubmit = rating > 0;
  const display = hovered || rating;

  return (
    <View style={s.page}>
      <PageHeader title="Leave Review" />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Order summary */}
        {order && (
          <View style={s.orderCard}>
            <Image
              source={{ uri: order.image }}
              style={s.orderImg}
              resizeMode="cover"
            />
            <View style={{ flex: 1 }}>
              <Text style={s.orderName}>{order.name}</Text>
              <Text style={s.orderMeta}>
                Size : {order.size} | Qty : {order.qty}pcs
              </Text>
              <Text style={s.orderPrice}>{format(order.price)}</Text>
            </View>
            <TouchableOpacity style={s.reorderBtn}>
              <Text style={s.reorderTxt}>Re-Order</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Rating question */}
        <Text style={s.question}>How is your order?</Text>

        {/* Star rating */}
        <Text style={s.ratingLabel}>Your overall rating</Text>
        <View style={s.starsRow}>
          {[1, 2, 3, 4, 5].map(i => (
            <TouchableOpacity
              key={i}
              onPress={() => setRating(i)}
              onPressIn={() => setHovered(i)}
              onPressOut={() => setHovered(0)}
              activeOpacity={0.8}
            >
              <Text style={[s.star, i <= display && s.starFilled]}>★</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Review text */}
        <Text style={s.fieldLabel}>Add detailed review</Text>
        <TextInput
          style={s.textarea}
          value={body}
          onChangeText={setBody}
          placeholder="Enter here"
          placeholderTextColor={Colors.textMuted}
          multiline
          numberOfLines={5}
          textAlignVertical="top"
        />

        {/* Add photo */}
        <TouchableOpacity style={s.addPhotoRow} activeOpacity={0.7}>
          <Text style={s.addPhotoIcon}>📷</Text>
          <Text style={s.addPhotoTxt}>add photo</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Footer */}
      <View style={s.footer}>
        <TouchableOpacity
          style={s.cancelBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Text style={s.cancelTxt}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[s.submitBtn, !canSubmit && s.submitBtnDis]}
          onPress={() => navigation.goBack()}
          disabled={!canSubmit}
          activeOpacity={0.85}
        >
          <Text style={s.submitTxt}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },

  orderCard: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  orderImg: {
    width: 72,
    height: 80,
    borderRadius: Radius.sm,
    backgroundColor: Colors.bgWarm,
  },
  orderName: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  orderMeta: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginBottom: 6,
  },
  orderPrice: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },
  reorderBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radius.full,
    ...Shadow.button,
  },
  reorderTxt: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.white,
  },

  question: {
    fontFamily: FontFamily.display,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  ratingLabel: {
    textAlign: 'center',
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginBottom: Spacing.xl,
  },
  star: { fontSize: 48, color: Colors.border },
  starFilled: { color: Colors.star },

  fieldLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  textarea: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    backgroundColor: Colors.white,
    padding: Spacing.md,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
    minHeight: 130,
  },

  addPhotoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.md,
  },
  addPhotoIcon: {
    fontSize: 16,
  },
  addPhotoTxt: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },

  footer: {
    flexDirection: 'row',
    gap: Spacing.md,
    padding: APP_PADDING,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: Radius.full,
    backgroundColor: Colors.bgWarm,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  cancelTxt: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
  },
  submitBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    ...Shadow.button,
  },
  submitBtnDis: { opacity: 0.45 },
  submitTxt: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.white,
  },
});
