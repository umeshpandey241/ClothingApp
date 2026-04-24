import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  PanResponder,
  StyleSheet,
  Alert,
  Dimensions,
  Modal,
  Pressable,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  Shadow,
  isTablet,
} from '../../theme/theme';
import type { Product } from '../../types/types';

// ─── Constants ────────────────────────────────────────────────────────────────
const { width: SCREEN_W } = Dimensions.get('window');
// const PEEK_STORAGE_KEY = '@cart_swipe_hint_shown';
const REVEAL_X = -80; // px left → reveals delete zone
const AUTO_DELETE_X = -180; // px left → auto-confirm delete
const LONG_PRESS_MS = 500;

// ─── Types ────────────────────────────────────────────────────────────────────
export interface CartEntry {
  product: Product;
  qty: number;
  size: string;
}

interface Props {
  entry: CartEntry;
  /** Pass true for the FIRST card only — triggers the peek onboarding */
  isFirstCard?: boolean;
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  formatPrice: (n: number) => string;
}

// ─── Component ────────────────────────────────────────────────────────────────
export function CartItem({
  entry,
  isFirstCard = false,
  onUpdateQty,
  onRemove,
  formatPrice,
}: Props) {
  // Swipe
  const translateX = useRef(new Animated.Value(0)).current;
  const deleteScale = useRef(new Animated.Value(0.6)).current;
  const [isOpen, setIsOpen] = useState(false);

  // Option 2 — hint pill
  const hintOpacity = useRef(new Animated.Value(0)).current;
  const [hintVisible, setHintVisible] = useState(true);

  // Option 3 — long-press bottom sheet
  const [menuVisible, setMenuVisible] = useState(false);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pressScale = useRef(new Animated.Value(1)).current;

  // ── Option 1 + 2: auto-peek + hint on first mount ────────────────────────
  useEffect(() => {
    let cancelled = false;

    const runOnboarding = async () => {
      // const shown = await AsyncStorage.getItem(PEEK_STORAGE_KEY);
      // if (shown || cancelled) return;

      // Fade in hint pill
      Animated.timing(hintOpacity, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }).start();

      // Wait then peek
      await new Promise<void>(r => setTimeout(r, 600));
      if (cancelled) return;

      Animated.sequence([
        Animated.spring(translateX, {
          toValue: REVEAL_X,
          useNativeDriver: true,
          tension: 70,
          friction: 9,
        }),
        Animated.delay(750),
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
          tension: 80,
          friction: 10,
        }),
      ]).start(async () => {
        if (cancelled) return;
        // await AsyncStorage.setItem(PEEK_STORAGE_KEY, '1');
        // Fade out hint after lingering a moment
        Animated.timing(hintOpacity, {
          toValue: 0,
          duration: 400,
          delay: 1000,
          useNativeDriver: true,
        }).start(() => !cancelled && setHintVisible(false));
      });
    };

    if (isFirstCard) runOnboarding();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Swipe helpers ─────────────────────────────────────────────────────────
  const dismissHint = useCallback(() => {
    if (!hintVisible) return;
    Animated.timing(hintOpacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setHintVisible(false));
  }, [hintVisible, hintOpacity]);

  const springBack = useCallback(() => {
    setIsOpen(false);
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
      tension: 80,
      friction: 10,
    }).start();
    Animated.spring(deleteScale, {
      toValue: 0.6,
      useNativeDriver: true,
    }).start();
  }, [translateX, deleteScale]);

  const openReveal = useCallback(() => {
    setIsOpen(true);
    dismissHint();
    Animated.spring(translateX, {
      toValue: REVEAL_X,
      useNativeDriver: true,
      tension: 80,
      friction: 10,
    }).start();
    Animated.spring(deleteScale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }, [translateX, deleteScale, dismissHint]);

  const slideOut = useCallback(
    (onDone: () => void) => {
      Animated.timing(translateX, {
        toValue: -SCREEN_W,
        duration: 240,
        useNativeDriver: true,
      }).start(onDone);
    },
    [translateX],
  );

  const confirmRemove = useCallback(() => {
    Alert.alert(
      'Remove item?',
      'Are you sure you want to remove this from your cart?',
      [
        { text: 'Cancel', style: 'cancel', onPress: springBack },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => slideOut(() => onRemove(entry.product.id)),
        },
      ],
    );
  }, [springBack, slideOut, onRemove, entry.product.id]);

  // ── PanResponder ──────────────────────────────────────────────────────────
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 6 && Math.abs(g.dy) < Math.abs(g.dx),
      onPanResponderGrant: () => translateX.stopAnimation(),
      onPanResponderMove: (_, g) => {
        const base = isOpen ? REVEAL_X : 0;
        const next = Math.min(0, Math.max(-SCREEN_W * 0.6, base + g.dx));
        translateX.setValue(next);
        const progress = Math.min(1, Math.abs(next) / 80);
        deleteScale.setValue(0.6 + 0.4 * progress);
      },
      onPanResponderRelease: (_, g) => {
        const base = isOpen ? REVEAL_X : 0;
        const finalX = base + g.dx;
        dismissHint();
        if (finalX < AUTO_DELETE_X) {
          confirmRemove();
        } else if (finalX < REVEAL_X / 2) {
          openReveal();
        } else {
          springBack();
        }
      },
    }),
  ).current;

  // ── Option 3: long-press handlers ────────────────────────────────────────
  const onPressIn = () => {
    Animated.spring(pressScale, {
      toValue: 0.97,
      useNativeDriver: true,
      tension: 300,
      friction: 10,
    }).start();
    longPressTimer.current = setTimeout(() => {
      Animated.spring(pressScale, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
      setMenuVisible(true);
    }, LONG_PRESS_MS);
  };

  const onPressOut = () => {
    Animated.spring(pressScale, { toValue: 1, useNativeDriver: true }).start();
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <>
      <View style={s.wrapper}>
        {/* ── Red delete backdrop (sits behind card) ── */}
        <View style={s.deleteZone}>
          <Animated.View
            style={[
              s.deleteIconCircle,
              { transform: [{ scale: deleteScale }] },
            ]}
          >
            <TouchableOpacity
              onPress={confirmRemove}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <MaterialCommunityIcons
                name="delete-outline"
                size={22}
                color={Colors.white}
              />
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* ── Swipeable card ── */}
        <Animated.View
          style={[
            s.card,
            { transform: [{ translateX }, { scale: pressScale }] },
          ]}
          {...panResponder.panHandlers}
        >
          {/* Pressable inner layer (long-press, Option 3) */}
          <Pressable
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            style={s.pressable}
          >
            {/* Image */}
            <View style={s.imgWrap}>
              <Image
                source={{ uri: entry.product.images[0] }}
                style={s.img}
                resizeMode="cover"
              />
            </View>

            {/* Info */}
            <View style={s.info}>
              <Text style={s.name} numberOfLines={1}>
                {entry.product.name}
              </Text>
              <View style={s.sizeBadge}>
                <Text style={s.sizeText}>Size: {entry.size}</Text>
              </View>
              <Text style={s.price}>{formatPrice(entry.product.price)}</Text>
            </View>

            {/* Right column: stepper + Option 4 trash */}
            <View style={s.rightCol}>
              {/* Vertical pill stepper */}
              <View style={s.stepper}>
                <TouchableOpacity
                  style={s.stepBtn}
                  onPress={() => onUpdateQty(entry.product.id, entry.qty + 1)}
                  activeOpacity={0.75}
                >
                  <Text style={s.stepPlus}>+</Text>
                </TouchableOpacity>
                <Text style={s.qty}>{entry.qty}</Text>
                <TouchableOpacity
                  style={s.stepBtn}
                  onPress={() =>
                    onUpdateQty(entry.product.id, Math.max(1, entry.qty - 1))
                  }
                  activeOpacity={0.75}
                >
                  <Text style={s.stepMinus}>−</Text>
                </TouchableOpacity>
              </View>

              {/* Option 4 — always-visible trash icon */}
              <TouchableOpacity
                style={s.trashBtn}
                onPress={confirmRemove}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name="delete-outline"
                  size={isTablet ? 20 : 17}
                  color={Colors.danger}
                />
              </TouchableOpacity>
            </View>
          </Pressable>

          {/* Option 2 — swipe hint pill (overlaid on card) */}
          {hintVisible && (
            <Animated.View
              style={[s.hintPill, { opacity: hintOpacity }]}
              pointerEvents="none"
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={11}
                color={Colors.white}
              />
              <Text style={s.hintText}>swipe to delete</Text>
            </Animated.View>
          )}
        </Animated.View>
      </View>

      {/* ── Option 3 — long-press bottom sheet ── */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable
          style={s.modalBackdrop}
          onPress={() => setMenuVisible(false)}
        >
          {/* Stop propagation so tapping inside sheet doesn't close it */}
          <Pressable style={s.bottomSheet} onPress={() => {}}>
            <View style={s.sheetHandle} />

            <Text style={s.sheetTitle} numberOfLines={1}>
              {entry.product.name}
            </Text>

            <TouchableOpacity
              style={s.sheetItem}
              onPress={() => {
                setMenuVisible(false);
                Alert.alert(
                  'Saved!',
                  `${entry.product.name} has been moved to your wishlist.`,
                );
              }}
              activeOpacity={0.7}
            >
              <View style={[s.sheetIconWrap, { backgroundColor: '#EDE9FF' }]}>
                <MaterialCommunityIcons
                  name="heart-outline"
                  size={20}
                  color={Colors.primary}
                />
              </View>
              <Text style={s.sheetItemText}>Save for later</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={Colors.textMuted}
                style={{ marginLeft: 'auto' }}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={s.sheetItem}
              onPress={() => {
                setMenuVisible(false);
                Alert.alert('Change size', 'Size picker coming soon.');
              }}
              activeOpacity={0.7}
            >
              <View style={[s.sheetIconWrap, { backgroundColor: '#E8F4FF' }]}>
                <MaterialCommunityIcons
                  name="ruler"
                  size={20}
                  color="#2E7CC4"
                />
              </View>
              <Text style={s.sheetItemText}>Change size</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={Colors.textMuted}
                style={{ marginLeft: 'auto' }}
              />
            </TouchableOpacity>

            <View style={s.sheetDivider} />

            <TouchableOpacity
              style={s.sheetItem}
              onPress={() => {
                setMenuVisible(false);
                // Small delay so modal closes before alert shows
                setTimeout(confirmRemove, 320);
              }}
              activeOpacity={0.7}
            >
              <View style={[s.sheetIconWrap, { backgroundColor: '#FEF2F2' }]}>
                <MaterialCommunityIcons
                  name="delete-outline"
                  size={20}
                  color={Colors.danger}
                />
              </View>
              <Text style={[s.sheetItemText, { color: Colors.danger }]}>
                Remove from cart
              </Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={Colors.danger}
                style={{ marginLeft: 'auto' }}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={s.sheetCancel}
              onPress={() => setMenuVisible(false)}
              activeOpacity={0.7}
            >
              <Text style={s.sheetCancelText}>Cancel</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const CARD_RADIUS = 18;
const IMG_W = isTablet ? 90 : 76;
const IMG_H = isTablet ? 100 : 84;

const s = StyleSheet.create({
  wrapper: {
    marginBottom: Spacing.md,
    borderRadius: CARD_RADIUS,
    overflow: 'hidden',
  },

  // Delete backdrop
  deleteZone: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.danger,
    borderRadius: CARD_RADIUS,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 22,
  },
  deleteIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Card
  card: {
    backgroundColor: Colors.white,
    borderRadius: CARD_RADIUS,
    overflow: 'hidden',
    ...Shadow.card,
  },
  pressable: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.md,
  },

  // Image
  imgWrap: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Colors.bgWarm,
  },
  img: {
    width: IMG_W,
    height: IMG_H,
  },

  // Info
  info: { flex: 1, minWidth: 0, gap: 5 },
  name: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    letterSpacing: 0.1,
  },
  sizeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.bgWarm,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  sizeText: {
    fontSize: 11,
    fontWeight: FontWeight.semibold,
    color: Colors.textMuted,
    letterSpacing: 0.3,
  },
  price: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },

  // Right column
  rightCol: { alignItems: 'center', gap: Spacing.sm },

  // Vertical stepper
  stepper: {
    alignItems: 'center',
    backgroundColor: Colors.bgWarm,
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 2,
    gap: 2,
    width: isTablet ? 42 : 36,
  },
  stepBtn: {
    width: isTablet ? 32 : 27,
    height: isTablet ? 32 : 27,
    borderRadius: 999,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
  },
  stepPlus: {
    fontSize: 16,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
    lineHeight: 20,
  },
  stepMinus: {
    fontSize: 16,
    fontWeight: FontWeight.bold,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  qty: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    minWidth: 16,
    paddingVertical: 2,
  },

  // Option 4 — always-visible trash
  trashBtn: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Option 2 — hint pill
  hintPill: {
    position: 'absolute',
    right: 10,
    top: '50%',
    marginTop: -13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 999,
  },
  hintText: {
    fontSize: 11,
    color: Colors.white,
    fontWeight: FontWeight.medium,
  },

  // Option 3 — bottom sheet
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.42)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingHorizontal: Spacing.lg,
    paddingBottom: 36,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 999,
    alignSelf: 'center',
    marginBottom: 18,
  },
  sheetTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  sheetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  sheetIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetItemText: {
    fontSize: FontSize.base,
    color: Colors.textPrimary,
    fontWeight: FontWeight.medium,
  },
  sheetDivider: {
    height: 6,
  },
  sheetCancel: {
    marginTop: 16,
    alignItems: 'center',
    paddingVertical: 15,
    backgroundColor: Colors.bgWarm,
    borderRadius: Radius.full,
  },
  sheetCancelText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
  },
});
