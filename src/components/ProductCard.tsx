import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import type { Product } from '../types/types';
import { getDiscountPercent } from '../data/mockData';
import { useCurrency } from '../context/CurrencyContext';
import {
  Colors,
  FontSize,
  FontWeight,
  Radius,
  Shadow,
  Spacing,
  isTablet,
} from '../theme/theme';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
  onWishlistToggle?: (id: string, isFav: boolean) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
}) => {
  const { format } = useCurrency();
  const { wishlist, toggleWishlist } = useWishlist();
  const isFav = wishlist.includes(product.id);

  const discount = getDiscountPercent(product);

  const handleWishlist = () => {
    toggleWishlist(product.id);
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(product)}
      activeOpacity={0.92}
    >
      {/* Image */}
      <View style={styles.imageWrap}>
        <Image
          source={{ uri: product.images[0] }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Discount badge */}
        {discount !== null && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>-{discount}%</Text>
          </View>
        )}

        {/* New badge */}
        {product.isNew && !discount && (
          <View style={[styles.badge, styles.badgeNew]}>
            <Text style={styles.badgeText}>NEW</Text>
          </View>
        )}

        {/* Wishlist */}
        <TouchableOpacity
          style={[styles.wishlistBtn, isFav && styles.wishlistBtnActive]}
          onPress={handleWishlist}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <MaterialCommunityIcons
            name={isFav ? 'heart' : 'heart-outline'}
            size={isTablet ? 20 : 16}
            color={isFav ? Colors.danger : Colors.textMuted}
          />
        </TouchableOpacity>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.price}>{format(product.price)}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.ratingVal}>{product.rating.toFixed(1)}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const WISHLIST_BTN = isTablet ? 38 : 32;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    overflow: 'hidden',
    ...Shadow.card,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 3 / 3.5,
    backgroundColor: Colors.bgWarm,
  },
  image: { width: '100%', height: '100%' },

  badge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.danger,
    borderRadius: Radius.full,
    paddingHorizontal: isTablet ? 9 : 7,
    paddingVertical: isTablet ? 4 : 3,
  },
  badgeNew: { backgroundColor: Colors.primary },
  badgeText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.white,
  },

  wishlistBtn: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: WISHLIST_BTN,
    height: WISHLIST_BTN,
    borderRadius: WISHLIST_BTN / 2,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
  },
  wishlistBtnActive: { backgroundColor: 'rgba(232,93,74,0.10)' },

  info: { padding: isTablet ? 12 : 9 },
  name: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: isTablet ? 8 : 6,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  star: { color: Colors.star, fontSize: isTablet ? 14 : 12 },
  ratingVal: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.textSecondary,
  },
  price: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },
});

export default ProductCard;
