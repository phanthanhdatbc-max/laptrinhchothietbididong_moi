
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import { useFavorites } from '../context/FavoritesContext';

import {
  colors,
  radius,
  space,
} from '../theme';

import type {
  RootStackParamList,
} from '../types';

type DetailProps = NativeStackScreenProps<
  RootStackParamList,
  'Detail'
>;

export default function DetailScreen({
  route,
}: DetailProps) {
  const { cafe } = route.params;

  const {
    isFavorite,
    toggle,
  } = useFavorites();

  const liked = isFavorite(cafe.id);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Avatar lớn */}
      <View style={styles.hero}>
        <Text style={styles.heroLetter}>
          {cafe.name.charAt(0)}
        </Text>
      </View>

      {/* Thông tin */}
      <Text style={styles.name}>
        {cafe.name}
      </Text>

      <Text style={styles.address}>
        📍 {cafe.address}
      </Text>

      {/* Rating và giá */}
      <View style={styles.metaRow}>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>
            ★ {cafe.rating}
          </Text>
        </View>

        <Text style={styles.price}>
          {cafe.price}
        </Text>
      </View>

      {/* Giới thiệu */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Giới thiệu
        </Text>

        <Text style={styles.description}>
          {cafe.desc}
        </Text>
      </View>

      {/* Tiện ích */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Tiện ích
        </Text>

        <View style={styles.tags}>
          {cafe.tags.map((tag) => (
            <View
              key={tag}
              style={styles.tag}
            >
              <Text style={styles.tagText}>
                {tag}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Thống kê đánh giá */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Thống kê đánh giá
        </Text>

        {cafe.ratingCounts.map((count, index) => (
          <View
            key={index}
            style={styles.ratingRow}
          >
            <Text style={styles.ratingLabel}>
              {index + 1} ★
            </Text>

            <View style={styles.barBackground}>
              <View
                style={[
                  styles.barFill,
                  {
                    width: `${
                      (count /
                        Math.max(
                          ...cafe.ratingCounts,
                          1
                        )) * 100
                    }%`,
                  },
                ]}
              />
            </View>

            <Text style={styles.ratingCount}>
              {count}
            </Text>
          </View>
        ))}
      </View>

      {/* Nút yêu thích */}
      <Pressable
        style={[
          styles.button,
          liked && styles.buttonLiked,
        ]}
        onPress={() => toggle(cafe.id)}
      >
        <Text style={styles.buttonText}>
          {liked
            ? '♥  Bỏ khỏi yêu thích'
            : '♡  Thêm vào yêu thích'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  container: {
    padding: space.lg,
    paddingBottom: 40,
  },

  hero: {
    height: 180,
    backgroundColor: colors.brand,
    borderRadius: radius.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: space.lg,
  },

  heroLetter: {
    color: '#FFFFFF',
    fontSize: 76,
    fontWeight: '700',
  },

  name: {
    fontSize: 29,
    fontWeight: '700',
    color: colors.ink,
  },

  address: {
    fontSize: 15,
    color: colors.mute,
    marginTop: space.sm,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    marginTop: space.md,
  },

  ratingBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: '#FFF4E0',
  },

  ratingText: {
    color: colors.star,
    fontWeight: '700',
  },

  price: {
    color: colors.mute,
    fontWeight: '600',
  },

  section: {
    marginTop: space.xl,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: space.md,
  },

  description: {
    fontSize: 15,
    lineHeight: 25,
    color: colors.mute,
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
  },

  tag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: '#E8F1FF',
  },

  tagText: {
    color: colors.brand,
    fontWeight: '600',
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    marginBottom: space.sm,
  },

  ratingLabel: {
    width: 35,
    color: colors.ink,
  },

  barBackground: {
    flex: 1,
    height: 8,
    backgroundColor: colors.border,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },

  barFill: {
    height: 8,
    backgroundColor: colors.brand,
    borderRadius: radius.pill,
  },

  ratingCount: {
    width: 30,
    textAlign: 'right',
    color: colors.mute,
  },

  button: {
    marginTop: space.xl,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    alignItems: 'center',
  },

  buttonLiked: {
    backgroundColor: colors.accent,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});