
import { CAFES } from '../data/cafes';
import type { Cafe } from '../types';

const wait = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// API giả lập tải toàn bộ danh sách
export async function fetchCafes(): Promise<Cafe[]> {
  await wait(900);

  // Bỏ dấu // để thử lỗi:
  // throw new Error('Mất mạng');

  return CAFES;
}

// Kiểu dữ liệu trả về của API phân trang
interface CafePage {
  items: Cafe[];
  totalPages: number;
}

// Số lượng quán trong mỗi trang
export const PAGE_SIZE = 4;

// API giả lập tải từng trang
export async function fetchCafesPage(
  page: number
): Promise<CafePage> {
  await wait(700);

  // Bỏ dấu // để thử lỗi:
  // throw new Error('Mất mạng');

  const start = (page - 1) * PAGE_SIZE;

  return {
    items: CAFES.slice(start, start + PAGE_SIZE),
    totalPages: Math.ceil(CAFES.length / PAGE_SIZE),
  };
}