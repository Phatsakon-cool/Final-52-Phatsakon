import { Tabs } from "expo-router";
import { FontAwesome6 } from '@expo/vector-icons'

export default function Layout(){
    return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: 'house', // Optional label for the tab
          tabBarIcon: ({ color, size }) => (
            <FontAwesome6 name="house" size={size} color={color} /> // FontAwesome icon for "home"
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          tabBarLabel: 'Add',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome6 name="plus" size={size} color={color} /> // FontAwesome icon for "add"
          ),
        }}
      />
    </Tabs>
  );
}