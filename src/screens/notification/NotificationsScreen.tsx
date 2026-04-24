import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { NOTIFICATIONS } from '../../data/mockData';
import type { AppNotification } from '../../types/types';
// import { PageHeader } from '../components/layout/PageHeader';
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  APP_PADDING,
} from '../../theme/theme';
import BottomNavBar from '../../components/BottomNavBar';
import PageHeader from '../../components/PageHeader';

// type NotifType = AppNotification['type'];

const ICONS: Record<string, string> = {
  order_shipped: 'truck-delivery-outline',
  flash_sale: 'lightning-bolt-outline',
  review_request: 'star-outline',
  payment_added: 'credit-card-outline',
  order_delivered: 'check-circle-outline',
  promo: 'tag-outline',
};

export default function NotificationsScreen() {
  const [items, setItems] = useState<AppNotification[]>(NOTIFICATIONS);

  // const unreadCount = items.filter(n => !n.read).length;
  const todayItems = items.filter(n => n.date === 'today');
  const yestItems = items.filter(n => n.date === 'yesterday');

  const markGroupRead = (date: string) =>
    setItems(prev =>
      prev.map(n => (n.date === date ? { ...n, read: true } : n)),
    );

  const renderGroup = (
    label: string,
    date: string,
    list: AppNotification[],
  ) => {
    if (list.length === 0) return null;
    const hasUnread = list.some(n => !n.read);
    return (
      <View key={date}>
        <View style={s.groupHeader}>
          <Text style={s.groupLabel}>{label.toUpperCase()}</Text>
          {hasUnread && (
            <TouchableOpacity onPress={() => markGroupRead(date)}>
              <Text style={s.markAll}>Mark all as read</Text>
            </TouchableOpacity>
          )}
        </View>
        {list.map(notif => (
          <View key={notif.id} style={[s.item, !notif.read && s.itemUnread]}>
            <View style={[s.iconWrap, !notif.read && s.iconWrapUnread]}>
              <MaterialCommunityIcons
                name={ICONS[notif.type] ?? 'bell-outline'}
                size={22}
                color={Colors.primary}
              />
            </View>
            <View style={s.content}>
              <View style={s.row}>
                <Text
                  style={[s.title, !notif.read && s.titleUnread]}
                  numberOfLines={1}
                >
                  {notif.title}
                </Text>
                <Text style={s.time}>{notif.time}</Text>
              </View>
              <Text style={s.body} numberOfLines={2}>
                {notif.body}
              </Text>
            </View>
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={s.page}>
      <View style={s.headerWrap}>
        <PageHeader title="Notification" />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {renderGroup('Today', 'today', todayItems)}
        {renderGroup('Yesterday', 'yesterday', yestItems)}
      </ScrollView>
      <BottomNavBar />
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },
  headerWrap: {},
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
    alignItems: 'flex-start',
  },
  itemUnread: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
    paddingLeft: 12,
    marginLeft: -APP_PADDING,
    paddingRight: 0,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.bgWarm,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  iconWrapUnread: { backgroundColor: 'rgba(61,43,31,0.10)' },
  content: { flex: 1 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  titleUnread: { color: Colors.primary },
  time: { fontSize: FontSize.xs, color: Colors.textMuted, flexShrink: 0 },
  body: { fontSize: FontSize.xs, color: Colors.textMuted, lineHeight: 18 },
  badge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  badgeTxt: {
    fontSize: 10,
    fontWeight: FontWeight.bold,
    color: Colors.white,
    letterSpacing: 0.4,
  },
});
