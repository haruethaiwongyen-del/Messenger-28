import { Tabs } from 'expo-router';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitleAlign: 'left',

        tabBarActiveTintColor: '#0084ff',
        tabBarInactiveTintColor: '#999',

        tabBarStyle: {
          height: 65,
          paddingBottom: 6,
        },

        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      {/* 💬 Messenger */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Messenger',
          tabBarLabel: 'Messenger', // ⭐ ชื่อล่าง
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubble" size={size} color={color} />
          ),
        }}
      />

      {/* 📚 สตอรี่ */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'สตอรี่',
          tabBarLabel: 'สตอรี่', // ⭐ ชื่อล่าง
          tabBarIcon: ({ color, size }) => (
            <Feather name="layers" size={size} color={color} />
          ),
        }}
      />

      {/* ☰ เมนู */}
      <Tabs.Screen
        name="id"
        options={{
          title: 'แชท',
          tabBarLabel: 'แชท', // ⭐ ชื่อล่าง
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="menu" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
