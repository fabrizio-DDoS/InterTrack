import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="estudos"
        options={{
          title: 'Estudos',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>📚</Text>,
        }}
      />
      <Tabs.Screen
        name="workandtravel"
        options={{
          title: 'W&T',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>✈️</Text>,
        }}
      />
      <Tabs.Screen
        name="highschool"
        options={{
          title: 'High School',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>🎓</Text>,
        }}
      />
      <Tabs.Screen
        name="WT"
        options={{
          href: null, // esconde da tab bar, mas a rota continua funcionando
        }}
      />
    </Tabs>
  );
}