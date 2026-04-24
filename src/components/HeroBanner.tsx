import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { BANNER_SLIDES } from '../data/mockData';
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  APP_PADDING,
  BANNER_HEIGHT,
} from '../theme/theme';

const { width: SCREEN_W } = Dimensions.get('window');
const BANNER_W = SCREEN_W - APP_PADDING * 2;

export default function HeroBanner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    let currentIndex = activeSlide;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % BANNER_SLIDES.length;

      scrollRef.current?.scrollTo({
        x: currentIndex * BANNER_W,
        animated: true,
      });

      setActiveSlide(currentIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeSlide]);

  return (
    <>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: APP_PADDING, marginBottom: Spacing.sm }}
        onMomentumScrollEnd={e =>
          setActiveSlide(Math.round(e.nativeEvent.contentOffset.x / BANNER_W))
        }
      >
        {BANNER_SLIDES.map(item => (
          <View key={item.id} style={[s.banner, { width: BANNER_W }]}>
            {/* Background image */}
            <Image source={{ uri: item.image }} style={s.bannerImg} />

            {/* Overlay */}
            <View style={s.overlay} />

            <View style={s.bannerContent}>
              <Text style={s.bannerEyebrow}>{item.eyebrow}</Text>
              <Text style={s.bannerTitle}>{item.title}</Text>
              <Text style={s.bannerSubtitle}>{item.subtitle}</Text>
              <TouchableOpacity style={s.bannerCta}>
                <Text style={s.bannerCtaText}>{item.ctaLabel}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={s.dots}>
        {BANNER_SLIDES.map((_, i) => (
          <View key={i} style={[s.dot, i === activeSlide && s.dotActive]} />
        ))}
      </View>
    </>
  );
}

const s = StyleSheet.create({
  banner: {
    height: BANNER_HEIGHT,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    backgroundColor: Colors.bannerBg,
  },
  bannerImg: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)', // adjust opacity as needed
  },
  bannerContent: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: APP_PADDING,
    paddingBottom: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  bannerEyebrow: {
    fontSize: FontSize.xs,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: FontWeight.semibold,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  bannerTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.white,
    lineHeight: 28,
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: FontSize.xs,
    color: 'rgba(255,255,255,0.75)',
    marginBottom: 12,
  },
  bannerCta: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  bannerCtaText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.primary,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginBottom: Spacing.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accentLight,
  },
  dotActive: {
    width: 20,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
});
