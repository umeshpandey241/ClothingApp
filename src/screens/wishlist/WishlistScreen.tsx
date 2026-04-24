import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  // TextInput,
  Switch,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  PRODUCTS,
  NOTIFICATIONS,
  COUPONS,
  getOrderById,
} from '../../data/mockData';
import { useCurrency } from '../../context/CurrencyContext';
import type { RootStackParamList } from '../../navigation';
import {
  Colors,
  // FontFamily,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  Shadow,
  APP_PADDING,
} from '../../theme/theme';
import { ProductCard } from '../../components/ProductCard';
import PageHeader from '../../components/PageHeader';
import BottomNavBar from '../../components/BottomNavBar';
import { CATEGORIES } from '../../data/mockData';
import { useWishlist } from '../../context/WishlistContext';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function WishlistScreen() {
  const navigation = useNavigation<Nav>();
  const { wishlist } = useWishlist();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const wishlistProducts = PRODUCTS.filter(p => wishlist.includes(p.id));
  wishlistProducts.length === 0;

  const filteredWishlist =
    selectedCategory === 'All'
      ? wishlistProducts
      : wishlistProducts.filter(p => p.category === selectedCategory);

  return (
    <View style={ss.page}>
      <PageHeader title="Wishlist" />

      {wishlist.length === 0 ? (
        // FIX: proper empty state when all items removed
        <View style={ss.emptyState}>
          <MaterialCommunityIcons
            name="heart-off-outline"
            size={64}
            color={Colors.accentLight}
          />
          <Text style={ss.emptyTitle}>Your wishlist is empty</Text>
          <Text style={ss.emptySubtitle}>
            Save items you love by tapping the heart icon on any product.
          </Text>
          <TouchableOpacity
            style={ss.emptyBtn}
            onPress={() => navigation.navigate('Home' as any)}
            activeOpacity={0.85}
          >
            <Text style={ss.emptyBtnText}>Explore Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: APP_PADDING,
            paddingBottom: 100,
          }}
        >
          {/* Category filter chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 16 }}
          >
            {['All', ...CATEGORIES.map(c => c.name)].map(cat => {
              const active = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  style={[ss.catChip, active && ss.catChipActive]}
                  onPress={() => setSelectedCategory(cat)}
                >
                  <Text style={[ss.catText, active && ss.catTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Filtered empty state */}
          {filteredWishlist.length === 0 ? (
            <View style={ss.filteredEmpty}>
              <MaterialCommunityIcons
                name="tag-search-outline"
                size={44}
                color={Colors.accentLight}
              />
              <Text style={ss.emptyTitle}>
                No items in "{selectedCategory}"
              </Text>
              <Text style={ss.emptySubtitle}>
                Try a different category or add more items to your wishlist.
              </Text>
            </View>
          ) : (
            <View style={ss.grid}>
              {filteredWishlist.map(product => (
                <View key={product.id} style={ss.gridItem}>
                  <ProductCard
                    product={product}
                    onPress={() =>
                      navigation.navigate('ProductDetail', { id: product.id })
                    }
                  />
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      )}

      <BottomNavBar activeTab="WishList" />
    </View>
  );
}
// ─── NotificationsScreen ──────────────────────────────────────────────────────
export function NotificationsScreen() {
  const [items, setItems] = useState(NOTIFICATIONS);

  const markAllRead = (date: string) =>
    setItems(prev =>
      prev.map(n => (n.date === date ? { ...n, read: true } : n)),
    );

  const today = items.filter(n => n.date === 'today');
  const yesterday = items.filter(n => n.date === 'yesterday');
  const unread = items.filter(n => !n.read).length;

  return (
    <View style={ss.page}>
      <View style={ns.header}>
        <PageHeader
          title={`Notifications${unread > 0 ? ` (${unread})` : ''}`}
        />
      </View>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
      >
        {[
          { date: 'today', label: 'Today', list: today },
          { date: 'yesterday', label: 'Yesterday', list: yesterday },
        ].map(group => (
          <View key={group.date}>
            <View style={ns.groupHeader}>
              <Text style={ns.groupLabel}>{group.label.toUpperCase()}</Text>
              {group.list.some(n => !n.read) && (
                <TouchableOpacity onPress={() => markAllRead(group.date)}>
                  <Text style={ns.markAll}>Mark all as read</Text>
                </TouchableOpacity>
              )}
            </View>
            {group.list.map(notif => (
              <View
                key={notif.id}
                style={[ns.item, !notif.read && ns.itemUnread]}
              >
                <View
                  style={[
                    ns.iconWrap,
                    !notif.read && { backgroundColor: 'rgba(61,43,31,0.10)' },
                  ]}
                >
                  <MaterialCommunityIcons
                    name="bell-outline"
                    size={22}
                    color={Colors.primary}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginBottom: 4,
                    }}
                  >
                    <Text
                      style={[
                        ns.title,
                        !notif.read && { color: Colors.primary },
                      ]}
                    >
                      {notif.title}
                    </Text>
                    <Text style={ns.time}>{notif.time}</Text>
                  </View>
                  <Text style={ns.body} numberOfLines={2}>
                    {notif.body}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const ns = StyleSheet.create({
  header: {},
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  groupLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.textMuted,
    letterSpacing: 0.8,
  },
  markAll: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.primary,
  },
  item: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  itemUnread: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
    paddingLeft: Spacing.sm,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.bgWarm,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  title: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    flex: 1,
  },
  time: { fontSize: FontSize.xs, color: Colors.textMuted },
  body: { fontSize: FontSize.xs, color: Colors.textMuted, lineHeight: 18 },
});

// ─── FilterScreen ─────────────────────────────────────────────────────────────
const SORT_OPTS = [
  { id: 'popular', label: 'Popular' },
  { id: 'most_recent', label: 'Most Recent' },
  { id: 'price_high', label: 'Price High' },
  { id: 'price_low', label: 'Price Low' },
];
const GENDER_OPTS = [
  { id: 'all', label: 'All' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
];

export function FilterScreen() {
  const [sort, setSort] = useState('popular');
  const [gender, setGender] = useState('all');
  const [min] = useState(2);
  const [max] = useState(150);
  const [rating, setRating] = useState<number | null>(null);
  const navigation = useNavigation<Nav>();

  const RATING_OPTS = [
    { label: '4.5 and above', min: 4.5 },
    { label: '4.0 - 4.5', min: 4.0 },
    { label: '3.5 - 4.0', min: 3.5 },
    { label: '3.0 - 3.5', min: 3.0 },
  ];

  return (
    <View style={ss.page}>
      <PageHeader title="Filter" />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
      >
        <Text style={fs.secTitle}>Gender</Text>
        <View style={fs.chips}>
          {GENDER_OPTS.map(o => (
            <TouchableOpacity
              key={o.id}
              style={[fs.chip, gender === o.id && fs.chipActive]}
              onPress={() => setGender(o.id)}
            >
              <Text style={[fs.chipText, gender === o.id && fs.chipTextActive]}>
                {o.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={fs.secTitle}>Sort by</Text>
        <View style={fs.chips}>
          {SORT_OPTS.map(o => (
            <TouchableOpacity
              key={o.id}
              style={[fs.chip, sort === o.id && fs.chipActive]}
              onPress={() => setSort(o.id)}
            >
              <Text style={[fs.chipText, sort === o.id && fs.chipTextActive]}>
                {o.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={fs.secTitle}>Pricing Range</Text>
        <View style={fs.priceRow}>
          <Text style={fs.priceLabel}>₹{min}</Text>
          <Text style={fs.priceLabel}>₹{max}+</Text>
        </View>

        <Text style={fs.secTitle}>Reviews</Text>
        {RATING_OPTS.map(o => (
          <TouchableOpacity
            key={o.min}
            style={fs.ratingRow}
            onPress={() => setRating(rating === o.min ? null : o.min)}
          >
            <Text style={fs.stars}>★★★★★ </Text>
            <Text style={fs.ratingLabel}>{o.label}</Text>
            <View style={[fs.radio, rating === o.min && fs.radioActive]}>
              {rating === o.min && <View style={fs.radioInner} />}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={fs.footer}>
        <TouchableOpacity
          style={fs.resetBtn}
          onPress={() => {
            setSort('popular');
            setGender('all');
            setRating(null);
          }}
        >
          <Text style={fs.resetText}>Reset Filter</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={fs.applyBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={fs.applyText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const fs = StyleSheet.create({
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
  chipText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  chipTextActive: { color: Colors.white },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between' },
  priceLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  stars: { color: Colors.star, fontSize: 14 },
  ratingLabel: { flex: 1, fontSize: FontSize.sm, color: Colors.textPrimary },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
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
  resetText: {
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
  applyText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.white,
  },
});

// ─── CouponScreen ─────────────────────────────────────────────────────────────
export function CouponScreen() {
  const [copied, setCopied] = useState<Set<string>>(new Set());

  const handleCopy = (id: string, _code: string) => {
    setCopied(prev => new Set([...prev, id]));
    setTimeout(
      () =>
        setCopied(prev => {
          const n = new Set(prev);
          n.delete(id);
          return n;
        }),
      3000,
    );
  };

  return (
    <View style={ss.page}>
      <PageHeader title="Coupon" />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
      >
        <Text
          style={{
            fontSize: FontSize.base,
            fontWeight: FontWeight.bold,
            color: Colors.textPrimary,
            marginBottom: Spacing.md,
            marginTop: Spacing.sm,
          }}
        >
          Best offers for you
        </Text>
        {COUPONS.map(coupon => (
          <View key={coupon.id} style={couponS.card}>
            <View style={couponS.top}>
              <Text style={couponS.code}>{coupon.code}</Text>
              <Text style={couponS.subtitle}>{coupon.subtitle}</Text>
              <View
                style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
              >
                <MaterialCommunityIcons
                  name="check-decagram"
                  size={16}
                  color={Colors.primary}
                />
                <Text style={couponS.desc}>{coupon.description}</Text>
              </View>
            </View>
            <View style={couponS.separator} />
            <TouchableOpacity
              style={couponS.copyBtn}
              onPress={() => handleCopy(coupon.id, coupon.code)}
              disabled={copied.has(coupon.id)}
            >
              <Text
                style={[
                  couponS.copyText,
                  copied.has(coupon.id) && { color: Colors.textMuted },
                ]}
              >
                {copied.has(coupon.id) ? '✓ Copied!' : 'COPY CODE'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const couponS = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    marginBottom: Spacing.md,
    overflow: 'hidden',
    ...Shadow.card,
  },
  top: { padding: Spacing.md },
  code: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  desc: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.primary,
  },
  separator: {
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.border,
  },
  copyBtn: { paddingVertical: 12, alignItems: 'center' },
  copyText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
    letterSpacing: 1.2,
  },
});

// ─── TrackOrderScreen ─────────────────────────────────────────────────────────
const TRACK_STEPS = [
  { id: 'placed', label: 'Order Placed', icon: 'clipboard-check-outline' },
  { id: 'in_progress', label: 'In Progress', icon: 'package-variant' },
  { id: 'shipped', label: 'Shipped', icon: 'truck-delivery-outline' },
  { id: 'delivered', label: 'Delivered', icon: 'home-circle-outline' },
];

export function TrackOrderScreen() {
  const route = useRoute<any>();
  const order = getOrderById(route.params?.orderId) ?? getOrderById('o1');
  const { format } = useCurrency();

  const activeStep = 2; // shipped

  return (
    <View style={ss.page}>
      <PageHeader title="Track Order" />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
      >
        {/* Order summary */}
        {order && (
          <View style={trs.orderCard}>
            <Image
              source={{ uri: order.image }}
              style={trs.orderImg}
              resizeMode="cover"
            />
            <View style={{ flex: 1 }}>
              <Text style={trs.orderName}>{order.name}</Text>
              <Text style={trs.orderMeta}>
                Size: {order.size} · Qty: {order.qty}
              </Text>
              <Text style={trs.orderPrice}>{format(order.price)}</Text>
            </View>
          </View>
        )}

        {/* Order details */}
        <Text style={trs.secTitle}>Order Details</Text>
        <View style={trs.detailRow}>
          <Text style={trs.detailLabel}>Expected Delivery</Text>
          <Text style={trs.detailValue}>03 Sep 2025</Text>
        </View>
        <View style={trs.detailRow}>
          <Text style={trs.detailLabel}>Tracking ID</Text>
          <Text style={trs.detailValue}>TRK452126542</Text>
        </View>

        {/* Timeline */}
        <Text style={[trs.secTitle, { marginTop: Spacing.lg }]}>
          Order Status
        </Text>
        {TRACK_STEPS.map((step, i) => {
          const done = i < activeStep;
          const active = i === activeStep;
          return (
            <View key={step.id} style={trs.stepRow}>
              <View style={trs.stepLeft}>
                <View
                  style={[
                    trs.dot,
                    done && trs.dotDone,
                    active && trs.dotActive,
                  ]}
                >
                  {done && (
                    <MaterialCommunityIcons
                      name="check"
                      size={13}
                      color={Colors.white}
                    />
                  )}
                  {active && <View style={trs.dotInner} />}
                </View>
                {i < TRACK_STEPS.length - 1 && (
                  <View
                    style={[trs.line, (done || active) && trs.lineActive]}
                  />
                )}
              </View>
              <View style={trs.stepInfo}>
                <Text
                  style={[
                    trs.stepLabel,
                    !done && !active && { color: Colors.textMuted },
                  ]}
                >
                  {step.label}
                </Text>
                <Text style={trs.stepTime}>
                  {i < activeStep ? '23 Aug 2025' : 'Expected 03 Sep 2025'}
                </Text>
              </View>
              <MaterialCommunityIcons
                name={step.icon as any}
                size={22}
                color={done || active ? Colors.primary : Colors.textMuted}
                style={{ opacity: done || active ? 1 : 0.4 }}
              />
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const trs = StyleSheet.create({
  orderCard: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginBottom: Spacing.lg,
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
  secTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  detailLabel: { fontSize: FontSize.sm, color: Colors.textMuted },
  detailValue: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    marginBottom: 0,
  },
  stepLeft: { alignItems: 'center', width: 28 },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  dotDone: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  dotActive: {
    borderColor: Colors.primary,
    boxShadow: '0 0 0 4px rgba(61,43,31,0.12)',
  } as any,
  dotInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: Colors.border,
    marginVertical: 2,
  },
  lineActive: { backgroundColor: Colors.primary },
  stepInfo: { flex: 1, paddingTop: 3, paddingBottom: Spacing.lg },
  stepLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  stepTime: { fontSize: FontSize.xs, color: Colors.textMuted },
});

// ─── SettingsScreen ───────────────────────────────────────────────────────────
export function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={ss.page}>
      <PageHeader title="Settings" />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
      >
        {[
          {
            icon: 'bell-outline',
            label: 'Notification Settings',
            hasSwitch: true,
          },
          { icon: 'lock-outline', label: 'Password Manager', hasSwitch: false },
          {
            icon: 'delete-outline',
            label: 'Delete Account',
            hasSwitch: false,
            danger: true,
          },
        ].map((item, i) => (
          <TouchableOpacity key={i} style={setS.row}>
            <View style={setS.left}>
              <MaterialCommunityIcons
                name={item.icon as any}
                size={22}
                color={(item as any).danger ? Colors.danger : Colors.primary}
              />
              <Text
                style={[
                  setS.label,
                  (item as any).danger && { color: Colors.danger },
                ]}
              >
                {item.label}
              </Text>
            </View>
            {item.hasSwitch ? (
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: Colors.border, true: Colors.accentLight }}
                thumbColor={notifications ? Colors.primary : Colors.textMuted}
              />
            ) : (
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={Colors.textMuted}
              />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const setS = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textPrimary,
  },
});

// ─── Shared styles ────────────────────────────────────────────────────────────
const ss = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },

  catChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    marginRight: 8,
  },

  catChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  catText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },

  catTextActive: {
    color: Colors.white,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    paddingTop: Spacing.sm,
  },
  gridItem: { width: '47%' },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: APP_PADDING * 2,
    gap: Spacing.sm,
    marginBottom: 80,
  },

  filteredEmpty: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    paddingHorizontal: APP_PADDING,
    backgroundColor: Colors.bgWarm,
    borderRadius: Radius.lg,
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },

  emptyTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },

  emptySubtitle: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },

  emptyBtn: {
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: 14,
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    ...Shadow.button,
  },

  emptyBtnText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.white,
  },
});

export default WishlistScreen;
