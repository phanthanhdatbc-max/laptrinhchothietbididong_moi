
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {
  StyleProp,
  ViewStyle,
  GestureResponderEvent,
} from 'react-native';

import type { Cafe } from '../types';

import {
  colors,
  radius,
  space,
} from '../theme';

type CafeCardProps = {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

export default function CafeCard({
  cafe,
  liked,
  onToggleLike,
  onPress,
  style,
}: CafeCardProps) {
  const handleLike = (event: GestureResponderEvent) => {
    event.stopPropagation();
    onToggleLike();
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        style,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      {/* Avatar */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {cafe.name.charAt(0)}
        </Text>
      </View>

      {/* Thông tin quán */}
      <View style={styles.info}>
        <Text
          style={styles.name}
          numberOfLines={1}
        >
          {cafe.name}
        </Text>

        <Text
          style={styles.address}
          numberOfLines={1}
        >
          {cafe.address}
        </Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            ★ {cafe.rating}
          </Text>
        </View>

        <Text style={styles.price}>
          {cafe.price}
        </Text>
      </View>

      {/* Nút yêu thích */}
      <Pressable
        onPress={handleLike}
        hitSlop={12}
        style={styles.heartButton}
      >
        <Text
          style={[
            styles.heart,
            liked ? styles.heartOn : styles.heartOff,
          ]}
        >
          {liked ? '♥' : '♡'}
        </Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    backgroundColor: colors.card,
    borderRadius: radius.card,
    marginBottom: space.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },

  pressed: {
    opacity: 0.85,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },

  info: {
    flex: 1,
    gap: 3,
    minWidth: 0,
  },

  name: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.ink,
  },

  address: {
    fontSize: 13,
    color: colors.mute,
  },

  badge: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: '#FFF4E0',
  },

  badgeText: {
    color: colors.star,
    fontWeight: '600',
    fontSize: 13,
  },

  price: {
    color: colors.mute,
    fontSize: 12,
  },

  heartButton: {
    padding: 4,
  },

  heart: {
    fontSize: 29,
  },

  heartOn: {
    color: colors.accent,
  },

  heartOff: {
    color: colors.mute,
  },
});