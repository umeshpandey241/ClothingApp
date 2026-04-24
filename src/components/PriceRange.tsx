import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  PanResponder,
  StyleSheet,
  LayoutChangeEvent,
} from 'react-native';

const PRICES = [2, 7, 22, 50, 100, 150];
const TRACK_COLOR = '#5C3A1E';
const TRACK_INACTIVE = '#D6D0C8';

export default function PricingRangeSlider() {
  const [minIdx, setMinIdx] = useState(1);
  const [maxIdx, setMaxIdx] = useState(4);
  const [trackWidth, setTrackWidth] = useState(0);

  const minIdxRef = useRef(minIdx);
  const maxIdxRef = useRef(maxIdx);
  const trackWidthRef = useRef(0);

  const pct = (idx: number) => idx / (PRICES.length - 1);

  const xToIdx = (x: number) => {
    const ratio = Math.max(0, Math.min(1, x / trackWidthRef.current));
    return Math.round(ratio * (PRICES.length - 1));
  };

  const makePanResponder = (isMin: boolean) =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {},
      onPanResponderMove: (_, gs) => {
        const thumbStartX =
          pct(isMin ? minIdxRef.current : maxIdxRef.current) *
          trackWidthRef.current;
        const newX = thumbStartX + gs.dx;
        const newIdx = xToIdx(newX);

        if (isMin) {
          if (newIdx < maxIdxRef.current) {
            minIdxRef.current = newIdx;
            setMinIdx(newIdx);
          }
        } else {
          if (newIdx > minIdxRef.current) {
            maxIdxRef.current = newIdx;
            setMaxIdx(newIdx);
          }
        }
      },
    });

  const panMin = useRef(makePanResponder(true)).current;
  const panMax = useRef(makePanResponder(false)).current;

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    trackWidthRef.current = w;
    setTrackWidth(w);
  };

  const leftPct = pct(minIdx);
  const widthPct = pct(maxIdx) - pct(minIdx);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pricing Range</Text>

      {/* Track */}
      <View style={styles.trackArea} onLayout={onLayout}>
        {/* Inactive track */}
        <View style={styles.trackInactive} />

        {/* Active fill */}
        <View
          style={[
            styles.trackActive,
            {
              left: leftPct * trackWidth,
              width: widthPct * trackWidth,
            },
          ]}
        />

        {/* Min thumb */}
        <View
          {...panMin.panHandlers}
          style={[styles.thumb, { left: leftPct * trackWidth - 9 }]}
        />

        {/* Max thumb */}
        <View
          {...panMax.panHandlers}
          style={[styles.thumb, { left: pct(maxIdx) * trackWidth - 9 }]}
        />
      </View>

      {/* Tick labels */}
      <View style={styles.tickRow}>
        {PRICES.map((p, i) => (
          <Text
            key={p}
            style={[
              styles.tick,
              i >= minIdx && i <= maxIdx && styles.tickActive,
            ]}
          >
            {i === PRICES.length - 1 ? `${p}+` : p}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    // backgroundColor: '#fff',
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  trackArea: {
    height: 20,
    justifyContent: 'center',
    marginBottom: 8,
  },
  trackInactive: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 4,
    borderRadius: 2,
    backgroundColor: TRACK_INACTIVE,
  },
  trackActive: {
    position: 'absolute',
    height: 4,
    borderRadius: 2,
    backgroundColor: TRACK_COLOR,
  },
  thumb: {
    position: 'absolute',
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: TRACK_COLOR,
    top: 1,
    zIndex: 2,
  },
  tickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  tick: {
    fontSize: 12,
    color: '#AAA',
  },
  tickActive: {
    color: '#1A1A1A',
    fontWeight: '600',
  },
});
