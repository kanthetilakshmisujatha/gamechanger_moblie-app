// Navbar.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import MessagesScreen from './Messages';
import HomeScreen from './Home';
import FeaturesScreen from './Features';
import CreateGameScreen from './CreateGame';


const Tab = createBottomTabNavigator();

const Navbar = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Features') iconName = focused ? 'rocket' : 'rocket-outline';
             else if (route.name === 'CreateGame') iconName = focused ? 'add-circle' : 'add-circle-outline';
          else if (route.name === 'Messages') iconName = focused ? 'chatbubble' : 'chatbubble-ellipses-outline';
       

          return (
            <View>
              <Ionicons name={iconName} size={size} color={color} />
              {route.name === 'Messages' && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>3</Text>
                </View>
              )}
            </View>
          );
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarActiveTintColor: '#96E660',
        tabBarInactiveTintColor: '#ccc',
        tabBarStyle: { 
          backgroundColor: '#091014', 
          height: 70, 
          paddingBottom: 5,
          borderTopWidth: 1,
          borderTopColor: '#1a1a1a',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Features" component={FeaturesScreen} />
            <Tab.Screen name="CreateGame" component={CreateGameScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />


    </Tab.Navigator>
  );
};

export default Navbar;

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -6,
    top: -3,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
    minWidth: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
