
import { Text } from 'react-native';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';

import type {
  RootStackParamList,
  TabParamList,
} from '../types';

import { colors } from '../theme';

const Tab = createBottomTabNavigator<TabParamList>();

const Stack =
  createNativeStackNavigator<RootStackParamList>();

// Stack: Khám phá -> Chi tiết
function ExploreStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.card,
        },

        headerTintColor: colors.ink,

        headerTitleStyle: {
          fontWeight: '700',
        },

        headerShadowVisible: false,

        contentStyle: {
          backgroundColor: colors.bg,
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'CafeGanToi',
        }}
      />

      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={({ route }) => ({
          title: route.params.cafe.name,
          headerBackTitle: 'Quay lại',
        })}
      />
    </Stack.Navigator>
  );
}

// Icon cho Bottom Tabs
const TabIcon = ({
  emoji,
  focused,
}: {
  emoji: string;
  focused: boolean;
}) => (
  <Text
    style={{
      fontSize: 21,
      opacity: focused ? 1 : 0.55,
    }}
  >
    {emoji}
  </Text>
);

// Bộ điều hướng chính
export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.card,
        },

        headerTintColor: colors.ink,

        headerTitleStyle: {
          fontWeight: '700',
        },

        headerShadowVisible: false,

        tabBarActiveTintColor: colors.brand,

        tabBarInactiveTintColor: colors.mute,

        tabBarStyle: {
          height: 64,
          paddingTop: 6,
          paddingBottom: 6,
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      {/* Tab Khám phá */}
      <Tab.Screen
        name="Explore"
        component={ExploreStack}
        options={{
          title: 'Khám phá',
          headerShown: false,

          tabBarIcon: ({ focused }) => (
            <TabIcon
              emoji="🧭"
              focused={focused}
            />
          ),
        }}
      />

      {/* Tab Yêu thích */}
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          title: 'Yêu thích',

          tabBarIcon: ({ focused }) => (
            <TabIcon
              emoji="♥"
              focused={focused}
            />
          ),
        }}
      />

      {/* Tab Tôi */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Tôi',

          tabBarIcon: ({ focused }) => (
            <TabIcon
              emoji="👤"
              focused={focused}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}