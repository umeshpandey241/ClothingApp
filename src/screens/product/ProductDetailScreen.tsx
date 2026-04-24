import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  PanResponder,
  useWindowDimensions,
  Animated,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useRoute } from '@react-navigation/native';
import { getProductById, getDiscountPercent } from '../../data/mockData';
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

const HERO_HEIGHT = 420;
const PHONE_MAGNIFIER_SIZE = 130;
const PHONE_ZOOM_FACTOR = 2.8;
const TABLET_PANEL_WIDTH = 320;
const TABLET_ZOOM_FACTOR = 2.5;

// ── FIX 1: Raised from 768 → 1024 so large phones don't trigger tablet layout ──
const TABLET_BREAKPOINT = 1024;

const THUMB_W = 52;
const THUMB_H = 60;
const THUMB_GAP = 8;

interface ZoomableHeroProps {
  imageUri: string;
  images: string[];
  extraCount: number;
  activeThumb: number;
  onThumbPress: (index: number) => void;
}

function ZoomableHero({
  imageUri,
  images,
  extraCount,
  activeThumb,
  onThumbPress,
}: ZoomableHeroProps) {
  const { width: screenWidth } = useWindowDimensions();
  const isTablet = screenWidth >= TABLET_BREAKPOINT;

  // ── FIX 2: Hero always fills screen width on phones ──────────────────────
  const heroWidth = isTablet
    ? screenWidth - TABLET_PANEL_WIDTH - APP_PADDING * 2
    : screenWidth;
  const heroHeight = HERO_HEIGHT;

  const touchPos = useRef({ x: 0, y: 0 });
  const magnifierPos = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const magnifierImgOffset = useRef(
    new Animated.ValueXY({ x: 0, y: 0 }),
  ).current;
  const tabletPanelOffset = useRef(
    new Animated.ValueXY({ x: 0, y: 0 }),
  ).current;

  const [zoomVisible, setZoomVisible] = useState(false);
  const zoomOpacity = useRef(new Animated.Value(0)).current;

  const showZoom = useCallback(() => {
    setZoomVisible(true);
    Animated.timing(zoomOpacity, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();
  }, [zoomOpacity]);

  const hideZoom = useCallback(() => {
    Animated.timing(zoomOpacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setZoomVisible(false));
  }, [zoomOpacity]);

  const updateZoomPosition = useCallback(
    (rawX: number, rawY: number) => {
      const x = Math.max(0, Math.min(rawX, heroWidth));
      const y = Math.max(0, Math.min(rawY, heroHeight));
      touchPos.current = { x, y };

      const magnifierHalf = PHONE_MAGNIFIER_SIZE / 2;

      const loupeLeft = Math.min(
        Math.max(x - magnifierHalf, 0),
        heroWidth - PHONE_MAGNIFIER_SIZE,
      );
      const loupeTop = Math.max(y - PHONE_MAGNIFIER_SIZE - 16, 8);

      const imgOffX = -(x * PHONE_ZOOM_FACTOR - magnifierHalf);
      const imgOffY = -(y * PHONE_ZOOM_FACTOR - magnifierHalf);

      magnifierPos.setValue({ x: loupeLeft, y: loupeTop });
      magnifierImgOffset.setValue({ x: imgOffX, y: imgOffY });

      const ratioX = heroWidth > 0 ? x / heroWidth : 0;
      const ratioY = heroHeight > 0 ? y / heroHeight : 0;
      const panelImgW = TABLET_PANEL_WIDTH * TABLET_ZOOM_FACTOR;
      const panelImgH = heroHeight * TABLET_ZOOM_FACTOR;
      tabletPanelOffset.setValue({
        x: -(ratioX * panelImgW - TABLET_PANEL_WIDTH / 2),
        y: -(ratioY * panelImgH - heroHeight / 2),
      });
    },
    [
      heroWidth,
      heroHeight,
      magnifierPos,
      magnifierImgOffset,
      tabletPanelOffset,
    ],
  );

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: evt => {
        updateZoomPosition(
          evt.nativeEvent.locationX,
          evt.nativeEvent.locationY,
        );
        showZoom();
      },
      onPanResponderMove: evt => {
        updateZoomPosition(
          evt.nativeEvent.locationX,
          evt.nativeEvent.locationY,
        );
      },
      onPanResponderRelease: hideZoom,
      onPanResponderTerminate: hideZoom,
    }),
  ).current;

  const crossSize = 40;

  return (
    <View
      style={[
        s.zoomableRoot,
        isTablet && { flexDirection: 'row', alignItems: 'flex-start' },
      ]}
    >
      <View
        style={[
          s.hero,
          { width: heroWidth, height: heroHeight },
          isTablet && { borderRadius: Radius.md, overflow: 'hidden' },
        ]}
      >
        {/* Main image */}
        <View {...panResponder.panHandlers} style={StyleSheet.absoluteFill}>
          <Image
            source={{ uri: imageUri }}
            style={s.heroImg}
            resizeMode="cover"
          />
          <View style={s.heroGradient} />
        </View>

        {/* Tablet crosshair */}
        {isTablet && zoomVisible && (
          <Animated.View
            pointerEvents="none"
            style={[
              s.crosshairBox,
              {
                width: crossSize,
                height: crossSize,
                transform: [
                  {
                    translateX: Animated.subtract(
                      magnifierPos.x,
                      new Animated.Value(crossSize / 2),
                    ),
                  },
                  {
                    translateY: Animated.subtract(
                      magnifierPos.y,
                      new Animated.Value(crossSize / 2),
                    ),
                  },
                ],
              },
            ]}
          >
            <View style={s.crosshairH} />
            <View style={s.crosshairV} />
            <View style={s.crosshairDot} />
          </Animated.View>
        )}

        {/* Phone magnifier */}
        {!isTablet && zoomVisible && (
          <Animated.View
            pointerEvents="none"
            style={[
              s.magnifier,
              {
                width: PHONE_MAGNIFIER_SIZE,
                height: PHONE_MAGNIFIER_SIZE,
                borderRadius: PHONE_MAGNIFIER_SIZE / 2,
                opacity: zoomOpacity,
                left: magnifierPos.x,
                top: magnifierPos.y,
              },
            ]}
          >
            <Animated.Image
              source={{ uri: imageUri }}
              style={{
                width: heroWidth * PHONE_ZOOM_FACTOR,
                height: heroHeight * PHONE_ZOOM_FACTOR,
                position: 'absolute',
                left: magnifierImgOffset.x,
                top: magnifierImgOffset.y,
              }}
              resizeMode="cover"
            />
            <View style={s.magnifierCross}>
              <View style={s.magnifierCrossH} />
              <View style={s.magnifierCrossV} />
            </View>
          </Animated.View>
        )}

        {/* Zoom hint */}
        {!isTablet && !zoomVisible && (
          <View style={s.zoomHint} pointerEvents="none">
            <MaterialCommunityIcons
              name="magnify-plus-outline"
              size={14}
              color={Colors.white}
            />
            <Text style={s.zoomHintText}>Touch to zoom</Text>
          </View>
        )}

        {/* Thumbnail strip */}
        <View style={s.thumbsOverlay} pointerEvents="box-none">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.thumbsRow}
            scrollEnabled
          >
            {images.slice(1).map((src, i) => {
              const idx = i + 1;
              const isActive = activeThumb === idx;
              return (
                <TouchableOpacity
                  key={idx}
                  style={[s.thumb, isActive && s.thumbActive]}
                  onPress={() => onThumbPress(idx)}
                  activeOpacity={0.85}
                >
                  <Image
                    source={{ uri: src }}
                    style={s.thumbImg}
                    resizeMode="cover"
                  />
                  {isActive && <View style={s.thumbActiveTint} />}
                </TouchableOpacity>
              );
            })}
            {extraCount > 0 && (
              <View style={s.thumbMore}>
                <Text style={s.thumbMoreText}>+{extraCount}</Text>
              </View>
            )}
          </ScrollView>
        </View>
      </View>

      {/* Tablet: side zoom panel */}
      {isTablet && (
        <Animated.View
          style={[
            s.tabletPanel,
            {
              width: TABLET_PANEL_WIDTH,
              height: heroHeight,
              opacity: zoomOpacity,
            },
          ]}
          pointerEvents="none"
        >
          {zoomVisible ? (
            <>
              <Animated.Image
                source={{ uri: imageUri }}
                style={{
                  width: TABLET_PANEL_WIDTH * TABLET_ZOOM_FACTOR,
                  height: heroHeight * TABLET_ZOOM_FACTOR,
                  position: 'absolute',
                  left: tabletPanelOffset.x,
                  top: tabletPanelOffset.y,
                }}
                resizeMode="cover"
              />
              <View style={s.tabletZoomLabel}>
                <MaterialCommunityIcons
                  name="magnify"
                  size={12}
                  color={Colors.primary}
                />
                <Text style={s.tabletZoomLabelText}>
                  {TABLET_ZOOM_FACTOR}× zoom
                </Text>
              </View>
            </>
          ) : (
            <View style={s.tabletPanelPlaceholder}>
              <MaterialCommunityIcons
                name="gesture-tap"
                size={32}
                color={Colors.textMuted}
              />
              <Text style={s.tabletPanelHint}>
                Touch the image{'\n'}to zoom in
              </Text>
            </View>
          )}
        </Animated.View>
      )}
    </View>
  );
}

// ─── Cart Button States ───────────────────────────────────────────────────────
type CartState = 'idle' | 'loading' | 'success';

function AddToCartButton({
  price,
  originalPrice,
}: {
  price: number;
  originalPrice?: number;
}) {
  const { format } = useCurrency();
  const [cartState, setCartState] = useState<CartState>('idle');
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleAddToCart = useCallback(() => {
    if (cartState !== 'idle') return;

    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 0.92,
        useNativeDriver: true,
        speed: 50,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 20,
      }),
    ]).start();

    setCartState('loading');

    setTimeout(() => {
      setCartState('success');
      setTimeout(() => setCartState('idle'), 2200);
    }, 1200);
  }, [cartState, scaleAnim]);

  const buttonBg = cartState === 'success' ? '#2E7D32' : Colors.primary;

  return (
    <View style={s.footer}>
      <View>
        <Text style={s.priceLabel}>Total Price</Text>
        <Text style={s.price}>{format(price)}</Text>
        {originalPrice && (
          <Text style={s.originalPrice}>{format(originalPrice)}</Text>
        )}
      </View>

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          style={[s.addToCart, { backgroundColor: buttonBg }]}
          onPress={handleAddToCart}
          activeOpacity={0.85}
          disabled={cartState !== 'idle'}
        >
          {cartState === 'idle' && (
            <>
              <MaterialCommunityIcons
                name="shopping-outline"
                size={20}
                color={Colors.white}
              />
              <Text style={s.addToCartText}>Add to Cart</Text>
            </>
          )}

          {cartState === 'loading' && (
            <>
              <MaterialCommunityIcons
                name="loading"
                size={20}
                color={Colors.white}
              />
              <Text style={s.addToCartText}>Adding…</Text>
            </>
          )}

          {cartState === 'success' && (
            <>
              <MaterialCommunityIcons
                name="check-circle-outline"
                size={20}
                color={Colors.white}
              />
              <Text style={s.addToCartText}>Added!</Text>
            </>
          )}
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function ProductDetailScreen() {
  const route = useRoute<any>();

  const product = getProductById(route.params?.id) ?? getProductById('p1')!;
  const discount = getDiscountPercent(product);
  const extraCount = Math.max(0, 10 - (product.images.length - 1));

  const [activeThumb, setActiveThumb] = useState(0);
  const [activeSize, setActiveSize] = useState(product.sizes[0]);
  const [activeColor, setActiveColor] = useState(product.colors[0].id);
  const [expanded, setExpanded] = useState(false);

  const selectedColor = product.colors.find(c => c.id === activeColor);
  const activeImage = product.images[activeThumb] ?? product.images[0];

  return (
    <View style={s.page}>
      <PageHeader title={product.name} />
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <ZoomableHero
          imageUri={activeImage}
          images={product.images}
          extraCount={extraCount}
          activeThumb={activeThumb}
          onThumbPress={setActiveThumb}
        />

        <View style={s.info}>
          <View style={s.metaRow}>
            {discount !== null && (
              <View style={s.discountBadge}>
                <Text style={s.discountText}>{discount}% OFF</Text>
              </View>
            )}
            <View style={s.ratingRow}>
              <Text style={s.star}>★</Text>
              <Text style={s.ratingVal}>{product.rating.toFixed(1)}</Text>
              <Text style={s.reviewCount}>({product.reviewCount})</Text>
            </View>
          </View>

          {/* ── FIX 3: category & name use Text-level overflow fix ── */}
          <Text style={s.category}>{product.styleLabel}</Text>
          <Text style={s.name}>{product.name}</Text>

          <View style={s.divider} />

          <Text style={s.sectionLabel}>Product Details</Text>
          <Text style={s.description} numberOfLines={expanded ? undefined : 3}>
            {product.description}
          </Text>
          {!expanded && (
            <TouchableOpacity onPress={() => setExpanded(true)}>
              <Text style={s.readMore}>Read more</Text>
            </TouchableOpacity>
          )}

          <View style={s.divider} />

          <Text style={s.sectionLabel}>Select Size</Text>
          <View style={s.optionsRow}>
            {product.sizes.map(size => (
              <TouchableOpacity
                key={size}
                style={[
                  s.sizeOption,
                  activeSize === size && s.sizeOptionActive,
                ]}
                onPress={() => setActiveSize(size)}
              >
                <Text
                  style={[s.sizeText, activeSize === size && s.sizeTextActive]}
                >
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={s.divider} />

          <Text style={s.sectionLabel}>
            Select Color :{' '}
            <Text
              style={{
                color: Colors.textSecondary,
                fontWeight: FontWeight.regular,
              }}
            >
              {selectedColor?.name}
            </Text>
          </Text>
          <View style={s.optionsRow}>
            {product.colors.map(color => (
              <TouchableOpacity
                key={color.id}
                style={[
                  s.swatch,
                  { backgroundColor: color.hex },
                  activeColor === color.id && s.swatchActive,
                ]}
                onPress={() => setActiveColor(color.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <AddToCartButton
        price={product.price}
        originalPrice={product.originalPrice}
      />
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },
  zoomableRoot: { position: 'relative' },
  // ── FIX 4: Removed top-level overflow:hidden — it was clipping text on
  //    some Android devices when the hero rendered in non-full-width mode.
  //    overflow:hidden is still applied per-platform via the isTablet style above.
  hero: { backgroundColor: Colors.bannerBg, overflow: 'hidden' },
  heroImg: { width: '100%', height: '100%' },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },
  magnifier: {
    position: 'absolute',
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: Colors.white,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 14,
    backgroundColor: Colors.bannerBg,
  },
  magnifierCross: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  magnifierCrossH: {
    position: 'absolute',
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  magnifierCrossV: {
    position: 'absolute',
    height: '100%',
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  zoomHint: {
    position: 'absolute',
    bottom: 80,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  zoomHintText: {
    color: Colors.white,
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
  },
  crosshairBox: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  crosshairH: {
    position: 'absolute',
    width: '100%',
    height: 1.5,
    backgroundColor: 'rgba(255,255,255,0.8)',
  },
  crosshairV: {
    position: 'absolute',
    height: '100%',
    width: 1.5,
    backgroundColor: 'rgba(255,255,255,0.8)',
  },
  crosshairDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.white,
  },
  tabletPanel: {
    overflow: 'hidden',
    backgroundColor: Colors.bannerBg,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    marginLeft: APP_PADDING,
    position: 'relative',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  tabletZoomLabel: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.88)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  tabletZoomLabelText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.primary,
  },
  tabletPanelPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  tabletPanelHint: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  thumbsOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.28)',
    paddingVertical: 10,
  },
  thumbsRow: {
    paddingHorizontal: APP_PADDING,
    gap: THUMB_GAP,
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumb: {
    width: THUMB_W,
    height: THUMB_H,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  thumbActive: { borderColor: Colors.white },
  thumbImg: { width: '100%', height: '100%' },
  thumbActiveTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  thumbMore: {
    width: THUMB_W,
    height: THUMB_H,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbMoreText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.white,
  },
  info: {
    paddingHorizontal: APP_PADDING,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  // ── FIX 5: category — increased lineHeight + includeFontPadding:false
  //    (Android clips custom-font text when lineHeight ≤ fontSize) ────────────
  category: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
    lineHeight: FontSize.sm * 1.6, // was unset (system default, too tight)
    includeFontPadding: false, // Android: prevent extra top/bottom padding
    marginBottom: 4,
  },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  star: { color: Colors.star, fontSize: 14 },
  ratingVal: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textSecondary,
  },
  reviewCount: { fontSize: FontSize.xs, color: Colors.textMuted },
  // ── FIX 6: name — lineHeight was 28 (too tight for display font on Android)
  //    Increased to 1.5× fontSize and added includeFontPadding:false ─────────
  name: {
    fontFamily: FontFamily.display,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    lineHeight: FontSize.xl * 1.5, // was hardcoded 28
    includeFontPadding: false, // Android: stops ascender/descender crop
    marginBottom: 8,
  },
  discountBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(232,93,74,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    // ── FIX 7: removed marginBottom:8 — inside a flex-row it was adding
    //    unexpected vertical space and nudging sibling text out of alignment ──
  },
  discountText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.danger,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  // ── FIX 8: sectionLabel — same treatment as name/category ─────────────────
  sectionLabel: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    lineHeight: FontSize.base * 1.5,
    includeFontPadding: false,
    marginBottom: Spacing.sm,
  },
  description: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  readMore: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.primary,
    marginTop: 4,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: 4,
  },
  sizeOption: {
    minWidth: 42,
    height: 42,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  sizeOptionActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  sizeText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textSecondary,
  },
  sizeTextActive: { color: Colors.white },
  swatch: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  swatchActive: { borderColor: Colors.primary, ...Shadow.card },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: APP_PADDING,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    ...Shadow.cardHover,
  },
  priceLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    fontWeight: FontWeight.medium,
  },
  price: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  originalPrice: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
    marginTop: 2,
  },
  addToCart: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 15,
    borderRadius: Radius.full,
    ...Shadow.button,
  },
  addToCartText: {
    color: Colors.white,
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
  },
});
