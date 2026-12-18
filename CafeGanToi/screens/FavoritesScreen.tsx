
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {
  BottomTabScreenProps,
} from '@react-navigation/bottom-tabs';

import CafeCard from '../components/CafeCard';

import { CAFES } from '../data/cafes';

import { useFavorites } from '../context/FavoritesContext';

import {
  colors,
  space,
} from '../theme';

import type {
  TabParamList,
} from '../types';

type FavoritesProps = BottomTabScreenProps<
  TabParamList,
  'Favorites'
>;

export default function FavoritesScreen({
  navigation,
}: FavoritesProps) {
  const {
    isFavorite,
    toggle,
  } = useFavorites();

  const favorites = CAFES.filter((cafe) =>
    isFavorite(cafe.id)
  );

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Quán cà phê yêu thích
      </Text>

      <Text style={styles.subtitle}>
        Những địa điểm bạn đã lưu
      </Text>

      {favorites.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>
            ♡
          </Text>

          <Text style={styles.emptyTitle}>
            Chưa có quán nào
          </Text>

          <Text style={styles.emptyText}>
            Hãy khám phá và thả tim những quán
            cà phê bạn yêu thích nhé!
          </Text>
        </View>
      ) : (
        favorites.map((cafe) => (
          <CafeCard
            key={cafe.id}
            cafe={cafe}
            liked={true}
            onToggleLike={() => toggle(cafe.id)}
            onPress={() =>
              navigation.navigate('Explore', {
                screen: 'Detail',
                params: { cafe },
              })
            }
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  container: {
    flexGrow: 1,
    padding: space.md,
    paddingTop: space.lg,
  },

  title: {
    fontSize: 25,
    fontWeight: '700',
    color: colors.ink,
  },

  subtitle: {
    fontSize: 14,
    color: colors.mute,
    marginTop: 5,
    marginBottom: space.xl,
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space.lg,
    paddingBottom: 80,
  },

  emptyIcon: {
    fontSize: 72,
    color: colors.mute,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.ink,
    marginTop: space.md,
  },

  emptyText: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    color: colors.mute,
    marginTop: space.sm,
  },
});