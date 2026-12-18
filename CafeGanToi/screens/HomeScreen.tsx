
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import CafeCard from '../components/CafeCard';
import Chip from '../components/Chip';
import FeaturedCarousel from '../components/FeaturedCarousel';
import ProgressBar from '../components/ProgressBar';
import SkeletonCard from '../components/SkeletonCard';

import { TAGS } from '../data/cafes';
import { fetchCafesPage } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';

import {
  colors,
  radius,
  space,
} from '../theme';

import type {
  Cafe,
  RootStackParamList,
} from '../types';

type HomeProps = NativeStackScreenProps<
  RootStackParamList,
  'Home'
>;

type SortBy = 'rating' | 'name';

export default function HomeScreen({
  navigation,
}: HomeProps) {
  // Quản lý yêu thích
  const { isFavorite, toggle } = useFavorites();

  // Trạng thái dữ liệu
  const [cafes, setCafes] = useState<Cafe[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Tiến độ tải dữ liệu: từ 0 đến 1
  const [progress, setProgress] = useState(0);

  // Tìm kiếm, lọc và sắp xếp
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortBy>('rating');

  // Tải dữ liệu theo từng trang
  const load = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError(null);
      setProgress(0);
      setCafes([]);

      // Tải trang đầu tiên
      const firstPage = await fetchCafesPage(1);

      const totalPages = firstPage.totalPages;

      // Hiển thị dữ liệu trang đầu ngay lập tức
      setCafes(firstPage.items);

      // Cập nhật tiến độ
      setProgress(
        totalPages === 0 ? 1 : 1 / totalPages
      );

      // Tắt Skeleton sau khi trang đầu tiên tải xong
      setLoading(false);

      // Tải những trang tiếp theo
      for (
        let page = 2;
        page <= totalPages;
        page++
      ) {
        const result = await fetchCafesPage(page);

        // Nối dữ liệu mới vào danh sách cũ
        setCafes((current) => [
          ...current,
          ...result.items,
        ]);

        // Cập nhật thanh tiến độ
        setProgress(page / totalPages);
      }
    } catch (e) {
      setError('Không tải được dữ liệu. Vui lòng thử lại.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Tự động tải dữ liệu khi mở màn hình
  useEffect(() => {
    load();
  }, [load]);

  // Tìm kiếm, lọc và sắp xếp danh sách
  const visible = useMemo(() => {
    let result = [...cafes];

    // Tìm kiếm theo tên
    const keyword = query.trim().toLocaleLowerCase('vi');

    if (keyword) {
      result = result.filter((cafe) =>
        cafe.name
          .toLocaleLowerCase('vi')
          .includes(keyword)
      );
    }

    // Lọc theo tag
    if (tag) {
      result = result.filter((cafe) =>
        cafe.tags.includes(tag)
      );
    }

    // Sắp xếp theo điểm hoặc tên
    result.sort((a: Cafe, b: Cafe) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }

      return a.name.localeCompare(b.name, 'vi');
    });

    return result;
  }, [cafes, query, tag, sortBy]);

  // 4 quán nổi bật có điểm cao nhất
  const featured = useMemo(() => {
    return [...cafes]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
  }, [cafes]);

  // Giao diện đầu danh sách
  const header = (
    <View style={styles.header}>
      {/* Thanh tiến độ */}
      {progress < 1 && (
        <View style={styles.progressContainer}>
          <ProgressBar value={progress} />

          <Text style={styles.progressText}>
            Đang tải thêm dữ liệu... {Math.round(progress * 100)}%
          </Text>
        </View>
      )}

      {/* Thông báo lỗi khi tải các trang tiếp theo */}
      {error !== null && cafes.length > 0 && (
        <View style={styles.inlineError}>
          <Text style={styles.inlineErrorText}>
            {error}
          </Text>

          <Pressable onPress={() => load()}>
            <Text style={styles.inlineRetry}>
              Thử lại
            </Text>
          </Pressable>
        </View>
      )}

      {/* Băng chuyền quán nổi bật */}
      <Text style={styles.sectionTitle}>
        Quán nổi bật
      </Text>

      <FeaturedCarousel items={featured} />

      {/* Tiêu đề */}
      <View style={styles.titleContainer}>
        <Text style={styles.heading}>
          Khám phá quán cà phê
        </Text>

        <Text style={styles.subtitle}>
          Tìm kiếm địa điểm yêu thích của bạn
        </Text>
      </View>

      {/* Ô tìm kiếm */}
      <TextInput
        style={styles.search}
        value={query}
        onChangeText={setQuery}
        placeholder="Tìm quán..."
        placeholderTextColor={colors.mute}
        clearButtonMode="while-editing"
        returnKeyType="search"
      />

      {/* Bộ lọc */}
      <Text style={styles.sectionTitle}>
        Lọc theo danh mục
      </Text>

      <View style={styles.row}>
        {TAGS.map((t) => (
          <Chip
            key={t}
            label={t}
            active={tag === t}
            onPress={() =>
              setTag(tag === t ? null : t)
            }
          />
        ))}
      </View>

      {/* Sắp xếp */}
      <Text style={styles.sectionTitle}>
        Sắp xếp danh sách
      </Text>

      <View style={styles.row}>
        <Chip
          label="Điểm cao"
          active={sortBy === 'rating'}
          onPress={() => setSortBy('rating')}
        />

        <Chip
          label="Tên A-Z"
          active={sortBy === 'name'}
          onPress={() => setSortBy('name')}
        />
      </View>

      {/* Số lượng kết quả */}
      <Text style={styles.resultCount}>
        Tìm thấy {visible.length} quán cà phê
      </Text>
    </View>
  );

  // Giao diện Skeleton Loading
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingTitle}>
          Đang khám phá quán cà phê...
        </Text>

        {[1, 2, 3, 4].map((item) => (
          <SkeletonCard key={item} />
        ))}
      </View>
    );
  }

  // Giao diện lỗi nếu chưa tải được dữ liệu nào
  if (error && cafes.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          {error}
        </Text>

        <Pressable
          style={styles.retry}
          onPress={() => load()}
        >
          <Text style={styles.retryText}>
            Thử lại
          </Text>
        </Pressable>
      </View>
    );
  }

  // Danh sách quán cà phê
  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.list}
      data={visible}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CafeCard
          cafe={item}
          liked={isFavorite(item.id)}
          onToggleLike={() => toggle(item.id)}
          onPress={() =>
            navigation.navigate('Detail', {
              cafe: item,
            })
          }
        />
      )}
      ListHeaderComponent={header}
      ListEmptyComponent={
        <Text style={styles.empty}>
          Không có quán phù hợp.
        </Text>
      }
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => load(true)}
          colors={[colors.brand]}
        />
      }
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: space.md,
    gap: space.md,
  },

  loadingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: space.sm,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
    padding: space.lg,
  },

  errorText: {
    fontSize: 16,
    color: colors.mute,
    textAlign: 'center',
  },

  retry: {
    marginTop: space.md,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.brand,
  },

  retryText: {
    color: '#fff',
    fontWeight: '600',
  },

  list: {
    padding: space.md,
    paddingBottom: space.xl,
    gap: space.md,
  },

  header: {
    gap: space.md,
    marginBottom: space.sm,
  },

  progressContainer: {
    gap: 6,
  },

  progressText: {
    color: colors.mute,
    fontSize: 13,
  },

  inlineError: {
    gap: 8,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },

  inlineErrorText: {
    color: colors.mute,
    fontSize: 13,
  },

  inlineRetry: {
    color: colors.brand,
    fontWeight: '700',
  },

  titleContainer: {
    gap: 4,
    marginTop: space.sm,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.ink,
  },

  subtitle: {
    fontSize: 14,
    color: colors.mute,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },

  search: {
    padding: 12,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    fontSize: 16,
    color: colors.ink,
  },

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
  },

  resultCount: {
    fontSize: 13,
    color: colors.mute,
  },

  empty: {
    textAlign: 'center',
    color: colors.mute,
    marginTop: 40,
    fontSize: 16,
  },
});