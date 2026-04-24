import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation';
import { getOrdersByStatus } from '../../data/mockData';
import { useCurrency } from '../../context/CurrencyContext';
import type { OrderStatus, Order } from '../../types/types';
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

type Nav = NativeStackNavigationProp<RootStackParamList>;

const TABS: { id: OrderStatus; label: string }[] = [
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
];

const ACTION_LABELS: Record<OrderStatus, string> = {
  active: 'Track Order',
  completed: 'Leave Review',
  cancelled: 'Re-Order',
};

export default function OrdersScreen() {
  const navigation = useNavigation<Nav>();
  const { format } = useCurrency();
  const [activeTab, setActiveTab] = useState<OrderStatus>('active');

  const orders = getOrdersByStatus(activeTab);

  const handleAction = (order: Order) => {
    if (order.status === 'active') {
      navigation.navigate('TrackOrder', { orderId: order.id });
    }
    if (order.status === 'completed') {
      navigation.navigate('Review', { orderId: order.id });
    }
  };

  return (
    <View style={styles.page}>
      <PageHeader title="My Orders" />

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.tabActive]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.id && styles.tabTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
          paddingTop: Spacing.sm,
        }}
      >
        {orders.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No {activeTab} orders</Text>
            <Text style={styles.emptySubtitle}>
              Your {activeTab} orders will appear here
            </Text>
          </View>
        ) : (
          orders.map(order => (
            <View key={order.id} style={styles.card}>
              <Image
                source={{ uri: order.image }}
                style={styles.cardImg}
                resizeMode="cover"
              />
              <View style={styles.cardInfo}>
                <Text style={styles.cardName} numberOfLines={1}>
                  {order.name}
                </Text>
                <Text style={styles.cardMeta}>
                  Size: {order.size} · Qty: {order.qty}
                </Text>
                <Text style={styles.cardPrice}>{format(order.price)}</Text>
              </View>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => handleAction(order)}
              >
                <Text style={styles.actionText}>
                  {ACTION_LABELS[order.status]}
                </Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.bg,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2.5,
    borderBottomColor: 'transparent',
  },
  tabActive: { borderBottomColor: Colors.primary },
  tabText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textMuted,
  },
  tabTextActive: { fontWeight: FontWeight.semibold, color: Colors.textPrimary },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cardImg: {
    width: 72,
    height: 80,
    borderRadius: Radius.sm,
    backgroundColor: Colors.bgWarm,
  },
  cardInfo: { flex: 1, minWidth: 0 },
  cardName: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cardMeta: { fontSize: FontSize.xs, color: Colors.textMuted, marginBottom: 6 },
  cardPrice: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },
  actionBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radius.full,
    ...Shadow.button,
  },
  actionText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.white,
  },
  empty: { alignItems: 'center', paddingTop: 60, gap: 8 },
  emptyTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  emptySubtitle: { fontSize: FontSize.sm, color: Colors.textMuted },
});
