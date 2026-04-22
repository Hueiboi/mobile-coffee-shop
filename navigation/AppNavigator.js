// src/navigation/AppNavigator.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import Screens (Giả định bạn đã tạo file)
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabIcon = ({ name, focused, color }) => {
  return (
    <View style={styles.iconContainer}>
      <Ionicons name={name} size={24} color={color} />
      {focused && <View style={styles.indicator} />}
    </View>
  );
};

const MainTab = () => {
  return (
    <Tab.Navigator 
      screenOptions={{ 
        headerShown: false,
        tabBarActiveTintColor: '#C67C4E', // Màu nâu cam khi active
        tabBarInactiveTintColor: '#A2A2A2', // Màu xám khi inactive
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 70, // Tăng chiều cao để TabBar thoáng hơn
          position: 'absolute',
          bottom: 0,
          borderTopWidth: 0, // Bỏ viền trên cho sang
          elevation: 10, // Shadow cho Android
          shadowColor: '#000', // Shadow cho iOS
          shadowOpacity: 0.05,
          shadowOffset: { width: 0, height: -10 },
          shadowRadius: 10,
        }
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name={focused ? "home" : "home-outline"} color={color} focused={focused} />
          ) 
        }}
      />
      <Tab.Screen 
        name="Favorite" 
        component={HomeScreen} 
        options={{ 
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name={focused ? "heart" : "heart-outline"} color={color} focused={focused} />
          ) 
        }}
      />
      <Tab.Screen 
        name="Bag" 
        component={HomeScreen}
        options={{ 
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name={focused ? "bag-handle" : "bag-handle-outline"} color={color} focused={focused} />
          ) 
        }}
      />
      <Tab.Screen 
        name="Notification" 
        component={HomeScreen} 
        options={{ 
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name={focused ? "notifications" : "notifications-outline"} color={color} focused={focused} />
          ) 
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Main" component={MainTab} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: 50,
  },
  indicator: {
    width: 10,
    height: 5,
    backgroundColor: '#C67C4E',
    borderRadius: 10,
    marginTop: 4,
    position: 'absolute',
    bottom: 12, 
  }
});

export default AppNavigator;