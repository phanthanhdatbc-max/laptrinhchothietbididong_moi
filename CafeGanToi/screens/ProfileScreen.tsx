
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useFavorites } from '../context/FavoritesContext';

import {
  colors,
  radius,
  space,
} from '../theme';

export default function ProfileScreen() {
  const { ids } = useFavorites();

  return (
    <View style={styles.container}>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          U
        </Text>
      </View>

      <Text style={styles.title}>
        Tài khoản của tôi
      </Text>

      <Text style={styles.subtitle}>
        Chào mừng bạn đến với CafeGanToi
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.label}>
          Tổng số quán yêu thích
        </Text>

        <Text style={styles.number}>
          {ids.length}
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.label}>
          Phiên bản ứng dụng
        </Text>

        <Text style={styles.value}>
          CafeGanToi 1.0.0
        </Text>
      </View>

      <Text style={styles.footer}>
        CafeGanToi – Tìm góc cà phê của riêng bạn.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: space.lg,
    alignItems: 'center',
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.brand,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: space.xl,
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '700',
  },

  title: {
    fontSize: 25,
    fontWeight: '700',
    color: colors.ink,
    marginTop: space.md,
  },

  subtitle: {
    fontSize: 14,
    color: colors.mute,
    marginTop: space.sm,
    textAlign: 'center',
  },

  infoCard: {
    width: '100%',
    backgroundColor: colors.card,
    padding: space.lg,
    borderRadius: radius.card,
    marginTop: space.lg,
  },

  label: {
    color: colors.mute,
    fontSize: 14,
  },

  number: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.accent,
    marginTop: space.sm,
  },

  value: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.ink,
    marginTop: space.sm,
  },

  footer: {
    marginTop: 'auto',
    marginBottom: space.lg,
    color: colors.mute,
    fontSize: 12,
    textAlign: 'center',
  },
});