
import { useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import CafeCard from './components/CafeCard';
import type { Cafe } from './types';

// Danh sách dữ liệu 3 quán cà phê
const CAFES: Cafe[] = [
  {
    id: '1',
    name: 'Hoa Sen Coffee',
    address: '12 Đường Sen',
    rating: 4.6,
  },
  {
    id: '2',
    name: 'Góc Phố',
    address: '34 Đường Phố',
    rating: 4.2,
  },
  {
    id: '3',
    name: 'Mộc Cà Phê',
    address: '5 Hẻm Mộc',
    rating: 4.8,
  },
];

export default function App() {
  // State lưu danh sách ID quán đã yêu thích
  const [likedIds, setLikedIds] = useState<string[]>([]);

  // Hàm thêm hoặc bỏ yêu thích
  const toggleLike = (id: string) => {
    setLikedIds((previousIds) => {
      if (previousIds.includes(id)) {
        return previousIds.filter(
          (itemId) => itemId !== id
        );
      }

      return [...previousIds, id];
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Tiêu đề ứng dụng */}
      <Text style={styles.title}>
        Cà phê gần tôi
      </Text>

      {/* Tổng số quán đã yêu thích */}
      <Text style={styles.sub}>
        Đã thích: {likedIds.length}
      </Text>

      {/* Hiển thị danh sách quán cà phê */}
      {CAFES.map((cafe) => (
        <CafeCard
          key={cafe.id}
          cafe={cafe}
          liked={likedIds.includes(cafe.id)}
          onToggleLike={() => toggleLike(cafe.id)}
        />
      ))}
    </ScrollView>
  );
}

// Định dạng giao diện ứng dụng
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 64,
    backgroundColor: '#f5f5f7',
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
  },

  sub: {
    marginTop: 4,
    marginBottom: 16,
    color: '#6e6e73',
  },
});