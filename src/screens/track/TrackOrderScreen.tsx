import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useRoute } from '@react-navigation/native';
import { getOrderById } from '../../data/mockData';
import { useCurrency } from '../../context/CurrencyContext';
import {
  Colors,
  // FontFamily,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  APP_PADDING,
} from '../../theme/theme';
import PageHeader from '../../components/PageHeader';

type StepStatus = 'done' | 'active' | 'pending';

interface TrackStep {
  id: string;
  label: string;
  time: string;
  status: StepStatus;
  icon: string;
}

const STEPS: TrackStep[] = [
  {
    id: 'placed',
    label: 'Order Placed',
    time: '23 Aug 2025, 04:25 PM',
    status: 'done',
    icon: 'clipboard-check-outline',
  },
  {
    id: 'in_progress',
    label: 'In Progress',
    time: '23 Aug 2025, 03:54 PM',
    status: 'done',
    icon: 'package-variant',
  },
  {
    id: 'shipped',
    label: 'Shipped',
    time: 'Expected 02 Sep 2025',
    status: 'active',
    icon: 'truck-delivery-outline',
  },
  {
    id: 'delivered',
    label: 'Delivered',
    time: 'Expected 03 Sep 2025',
    status: 'pending',
    icon: 'home-circle-outline',
  },
];

export default function TrackOrderScreen() {
  const route = useRoute<any>();
  const { format } = useCurrency();
  const order = getOrderById(route.params?.orderId) ?? getOrderById('o1');

  return (
    <View style={s.page}>
      <PageHeader title="Track Order" />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Order summary card */}
        {order && (
          <View style={s.orderCard}>
            <Image
              source={{ uri: order.image }}
              style={s.orderImg}
              resizeMode="cover"
            />
            <View style={s.orderInfo}>
              <Text style={s.orderName}>{order.name}</Text>
              <Text style={s.orderMeta}>
                Size : {order.size} | Qty : {order.qty}pcs
              </Text>
              <Text style={s.orderPrice}>{format(order.price)}</Text>
            </View>
          </View>
        )}

        {/* Order details */}
        <Text style={s.secTitle}>Order Details</Text>
        <View style={s.detailCard}>
          <View style={s.detailRow}>
            <Text style={s.detailLabel}>Expected Delivery Date</Text>
            <Text style={s.detailValue}>03 Sep 2025</Text>
          </View>
          <View style={s.detailRow}>
            <Text style={s.detailLabel}>Tracking ID</Text>
            <Text style={s.detailValue}>TRK452126542</Text>
          </View>
        </View>

        {/* Timeline */}
        <Text style={s.secTitle}>Order Status</Text>
        <View style={s.timeline}>
          {STEPS.map((step, i) => {
            const isDone = step.status === 'done';
            const isActive = step.status === 'active';
            const isLast = i === STEPS.length - 1;

            return (
              <View key={step.id} style={s.stepRow}>
                {/* Left column: dot + connector line */}
                <View style={s.stepLeft}>
                  <View
                    style={[
                      s.dot,
                      isDone && s.dotDone,
                      isActive && s.dotActive,
                    ]}
                  >
                    {isDone && (
                      <MaterialCommunityIcons
                        name="check"
                        size={13}
                        color={Colors.white}
                      />
                    )}
                    {isActive && <View style={s.dotInner} />}
                  </View>
                  {!isLast && (
                    <View
                      style={[s.line, (isDone || isActive) && s.lineActive]}
                    />
                  )}
                </View>

                {/* Step text */}
                <View
                  style={[s.stepText, !isLast && { paddingBottom: Spacing.lg }]}
                >
                  <Text
                    style={[
                      s.stepLabel,
                      step.status === 'pending' && s.textMuted,
                    ]}
                  >
                    {step.label}
                  </Text>
                  <Text style={s.stepTime}>{step.time}</Text>
                </View>

                {/* Right icon */}
                <View style={s.stepIcon}>
                  <MaterialCommunityIcons
                    name={step.icon}
                    size={22}
                    color={
                      step.status === 'pending'
                        ? Colors.textMuted
                        : Colors.primary
                    }
                    style={{ opacity: step.status === 'pending' ? 0.4 : 1 }}
                  />
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },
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
  orderInfo: { flex: 1 },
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
    marginTop: Spacing.sm,
  },
  detailCard: { marginBottom: Spacing.lg },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  detailLabel: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  detailValue: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  timeline: {},
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md },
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
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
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
  stepText: { flex: 1, paddingTop: 3 },
  stepLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  stepTime: { fontSize: FontSize.xs, color: Colors.textMuted },
  textMuted: { color: Colors.textMuted },
  stepIcon: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
});
