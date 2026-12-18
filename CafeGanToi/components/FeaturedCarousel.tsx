
import { useState } from 'react';

import {
  FlatList,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import PaginationDots from './PaginationDots';

import {
  colors,
  radius,
  space,
} from '../theme';

import type { Cafe } from '../types';

interface FeaturedCarouselProps {
  items: Cafe[];
}

export default function FeaturedCarousel({
  items,
}: FeaturedCarouselProps) {
  const { width } = useWindowDimensions();

  const itemWidth = width - space.md * 2;

  const [page, setPage] = useState(0);

  if (items.length === 0) {
    return null;
  }

  return (
    <View>
      <FlatList
        data={items}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={(e) => {
          const currentPage = Math.round(
            e.nativeEvent.contentOffset.x / itemWidth
          );

          setPage(
            Math.max(
              0,
              Math.min(currentPage, items.length - 1)
            )
          );
        }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.slide,
              { width: itemWidth },
            ]}
          >
            <Text style={styles.kicker}>
              QUÁN NỔI BẬT
            </Text>

            <Text style={styles.name}>
              {item.name}
            </Text>

            <Text style={styles.meta}>
              ★ {item.rating} · {item.address}
            </Text>
          </View>
        )}
      />

      <PaginationDots
        count={items.length}
        active={page}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    padding: space.lg,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    gap: 6,
    minHeight: 125,
    justifyContent: 'center',
  },

  kicker: {
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
    fontSize: 12,
  },

  name: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },

  meta: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13,
  },
});