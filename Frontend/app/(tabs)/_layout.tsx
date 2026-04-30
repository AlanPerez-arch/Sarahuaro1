import { Tabs } from 'expo-router';
import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      {/* Aquí le decimos a Expo que nuestra pestaña principal se llama "ninos" */}
      <Tabs.Screen 
        name="ninos" 
        options={{ 
          title: 'Niños',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="account-group" size={28} color={color} />,
        }} 
      />
    </Tabs>
  );
}