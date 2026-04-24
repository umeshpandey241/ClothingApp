import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';

import type { Product } from '../types/types';
import { FILTER_TAGS, PRODUCTS } from '../data/mockData';
import { useCountdown } from '../hooks/useCountdown';
import ProductCard from './ProductCard';

const INITIAL_SECONDS = 2 * 3600 + 12 * 60 + 56;

interface FlashSaleProps {
  products?: Product[];
}

const FlashSale: React.FC<FlashSaleProps> = ({ products = PRODUCTS }) => {
  const [activeTag, setActiveTag] = useState('newest');
  const timer = useCountdown(INITIAL_SECONDS);

  const filtered =
    activeTag === 'all'
      ? products
      : products.filter(p =>
          activeTag === 'man'
            ? ['jacket', 'pant', 'tshirt'].includes(p.category)
            : activeTag === 'women'
            ? ['dress', 'bag'].includes(p.category)
            : true,
        );

  return (
    <View style={styles.flashSale}>
      <View style={styles.header}>
        <Text style={styles.title}>Flash Sale</Text>

        <View style={styles.timer}>
          <Text style={styles.timerLabel}>Closing in :</Text>

          <View style={styles.timerBlocks}>
            <Text style={styles.timeBlock}>{timer.hours}</Text>
            <Text style={styles.separator}>:</Text>
            <Text style={styles.timeBlock}>{timer.minutes}</Text>
            <Text style={styles.separator}>:</Text>
            <Text style={styles.timeBlock}>{timer.seconds}</Text>
          </View>
        </View>
      </View>

      <View style={styles.tags}>
        {FILTER_TAGS.map(tag => {
          const isActive = activeTag === tag.id;

          return (
            <TouchableOpacity
              key={tag.id}
              style={[
                styles.tag,
                isActive ? styles.tagActive : styles.tagInactive,
              ]}
              onPress={() => setActiveTag(tag.id)}
              activeOpacity={0.7}
            >
              <Text style={[styles.tagText, isActive && styles.tagTextActive]}>
                {tag.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Product Grid */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <ProductCard
              product={item}
              onPress={function (): void {
                throw new Error('Function not implemented.');
              }}
            />
          </View>
        )}
        scrollEnabled={false} // important (inside ScrollView)
      />
    </View>
  );
};

export default FlashSale;

const styles = StyleSheet.create({
  flashSale: {
    marginVertical: 12,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
  },

  timer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  timerLabel: {
    fontSize: 12,
    marginRight: 6,
  },

  timerBlocks: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  timeBlock: {
    backgroundColor: '#000',
    color: '#fff',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 12,
  },

  separator: {
    marginHorizontal: 2,
  },

  tags: {
    flexDirection: 'row',
    marginBottom: 10,
  },

  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
  },

  tagActive: {
    backgroundColor: '#000',
  },

  tagInactive: {
    backgroundColor: '#f0f0f0',
  },

  tagText: {
    fontSize: 12,
  },

  tagTextActive: {
    color: '#fff',
  },

  cardWrap: {
    flex: 1,
    margin: 6,
  },
});
