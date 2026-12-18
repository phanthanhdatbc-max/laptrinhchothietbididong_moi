
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import CafeCard from '../components/CafeCard';

import { CAFES } from '../data/cafes';

import { useFavorites } from '../context/FavoritesContext';

import {
  colors,
  space,
} from '../theme';

import type {
  RootStackParamList,
} from '../types';

type HomeProps = NativeStackScreenProps<
  RootStackParamList,
  'Home'
>;

export default function HomeScreen({
  navigation,
}: HomeProps) {
  const {
    ids,
    isFavorite,
    toggle,
  } = useFavorites();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Tiêu đề */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>
            Cà phê gần tôi
          </Text>

          <Text style={styles.subtitle}>
            Tìm không gian dành riêng cho bạn
          </Text>
        </View>

        <View style={styles.countBadge}>
          <Text style={styles.countText}>
            ♥ {ids.length}
          </Text>
        </View>
      </View>

      {/* Tiêu đề danh sách */}
      <Text style={styles.sectionTitle}>
        Khám phá quán cà phê
      </Text>

      {/* Danh sách quán */}
      {CAFES.map((cafe) => (
        <CafeCard
          key={cafe.id}
          cafe={cafe}
          liked={isFavorite(cafe.id)}
          onToggleLike={() => toggle(cafe.id)}
          onPress={() =>
            navigation.navigate('Detail', { cafe })
          }
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  container: {
    padding: space.md,
    paddingTop: space.lg,
    paddingBottom: 40,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.xl,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.ink,
  },

  subtitle: {
    fontSize: 13,
    color: colors.mute,
    marginTop: 5,
  },

  countBadge: {
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: 999,
    backgroundColor: colors.card,
  },

  countText: {
    color: colors.accent,
    fontWeight: '700',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: space.md,
  },
});