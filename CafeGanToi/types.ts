
import type { NavigatorScreenParams } from '@react-navigation/native';

// Thông tin một quán cà phê
export interface Cafe {
  id: string;
  name: string;
  address: string;
  rating: number;
  price: string;
  tags: string[];
  lat: number;
  lng: number;
  desc: string;
  ratingCounts: number[];
}

// Điều hướng Stack
export type RootStackParamList = {
  Home: undefined;
  Detail: {
    cafe: Cafe;
  };
};

// Điều hướng Bottom Tabs
export type TabParamList = {
  Explore: NavigatorScreenParams<RootStackParamList>;
  Favorites: undefined;
  Profile: undefined;
};