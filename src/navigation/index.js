import React, { useState } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { C, mono } from '../theme';
import Icon from '../components/Icon';

import HomeScreen from '../screens/HomeScreen';
import FriendsScreen from '../screens/FriendsScreen';
import FriendDetail from '../screens/FriendDetail';
import QuestsScreen from '../screens/QuestsScreen';
import StatsScreen from '../screens/StatsScreen';
import PremiumScreen from '../screens/PremiumScreen';
import MeScreen from '../screens/MeScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TABS = [
  { name: 'Home',    label: 'HUB',     icon: 'home',   screen: HomeScreen },
  { name: 'Friends', label: 'REDE',    icon: 'people', screen: FriendsScreen },
  { name: 'Quests',  label: 'MISSÕES', icon: 'quest',  screen: QuestsScreen },
  { name: 'Stats',   label: 'DADOS',   icon: 'chart',  screen: StatsScreen },
  { name: 'Pro',     label: 'PRO',     icon: 'bolt',   screen: null, accent: true },
  { name: 'Me',      label: 'PERFIL',  icon: 'me',     screen: null },
];

function TabBarIcon({ name, accent, focused }) {
  const color = focused
    ? (accent ? C.amber : C.lime)
    : accent ? C.amber : C.textMute;
  return <Icon name={name} size={18} color={color} />;
}

function AppTabs({ isPremium, setIsPremium }) {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: C.surface,
          borderTopColor: C.border,
          borderTopWidth: 1,
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom,
          paddingTop: 0,
          position: 'absolute',
          bottom: 0,
          left: 12,
          right: 12,
          borderRadius: 16,
          marginBottom: 8,
          elevation: 0,
        },
        tabBarActiveTintColor: C.lime,
        tabBarInactiveTintColor: C.textMute,
        tabBarLabelStyle: {
          fontFamily: mono,
          fontSize: 8.5,
          letterSpacing: 1,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          tabBarLabel: 'HUB',
          tabBarIcon: ({ focused }) => <TabBarIcon name="home" focused={focused} />,
        }}
      >
        {(props) => (
          <HomeScreen
            {...props}
            isPremium={isPremium}
            onOpenPro={() => props.navigation.navigate('Pro')}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Friends"
        options={{
          tabBarLabel: 'REDE',
          tabBarIcon: ({ focused }) => <TabBarIcon name="people" focused={focused} />,
        }}
      >
        {(props) => <FriendsScreen {...props} />}
      </Tab.Screen>

      <Tab.Screen
        name="Quests"
        component={QuestsScreen}
        options={{
          tabBarLabel: 'MISSÕES',
          tabBarIcon: ({ focused }) => <TabBarIcon name="quest" focused={focused} />,
        }}
      />

      <Tab.Screen
        name="Stats"
        component={StatsScreen}
        options={{
          tabBarLabel: 'DADOS',
          tabBarIcon: ({ focused }) => <TabBarIcon name="chart" focused={focused} />,
        }}
      />

      <Tab.Screen
        name="Pro"
        options={{
          tabBarLabel: 'PRO',
          tabBarActiveTintColor: C.amber,
          tabBarIcon: ({ focused }) => <TabBarIcon name="bolt" accent focused={focused} />,
        }}
      >
        {(props) => (
          <PremiumScreen
            {...props}
            isPremium={isPremium}
            setIsPremium={setIsPremium}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Me"
        options={{
          tabBarLabel: 'PERFIL',
          tabBarIcon: ({ focused }) => <TabBarIcon name="me" focused={focused} />,
        }}
      >
        {(props) => (
          <MeScreen
            {...props}
            isPremium={isPremium}
            onOpenPro={() => props.navigation.navigate('Pro')}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const [isPremium, setIsPremium] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs">
          {(props) => (
            <AppTabs
              {...props}
              isPremium={isPremium}
              setIsPremium={setIsPremium}
            />
          )}
        </Stack.Screen>
        <Stack.Screen
          name="FriendDetail"
          component={FriendDetail}
          options={{ animation: 'slide_from_right' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
