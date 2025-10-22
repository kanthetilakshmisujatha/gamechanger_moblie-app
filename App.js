import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import Navbar from './screens/Navbar'; // Bottom Tabs
import ProfileScreen from './screens/ProfileScreen';
import ChatDetailScreen from './screens/ChatDetail';
import FeaturesScreen from './screens/Features';
import SplitExpensesScreen from './screens/featurespages/SplitExpensesScreen';
import EventsScreen from './screens/featurespages/EventsScreen';
import EventDetailScreen from './screens/featurespages/EventDetailScreen';
import LiveStreamingScreen from './screens/featurespages/LiveStreamingScreen';
import AppFeaturesScreen from './screens/featurespages/AppFeaturesScreen';
import PricingScreen from './screens/profile/PricingScreen';
import ContactSupportScreen from './screens/profile/ContactSupportScreen';
import HelpCenterScreen from './screens/profile/HelpCenterScreen';
import NotificationScreen from './screens/featurespages/NotificationScreen';
// import Dashboard from './screens/Dashbord/Dashboardpage';
import DashboardScreen from './screens/profile/DashboardScreen';
import SchedulePage from './screens/Dashbord/SchedulePage';
import TeamManagementScreen from './screens/Dashbord/TeamManagementScreen';
import FindOpponentsScreen from './screens/Dashbord/FindOpponentsScreen';
import DashboardPage from './screens/Dashbord/DashboardPage';
// import ContactSupportScreen from './screens/ContactSupportScreen';
// import HelpCenterScreen from './screens/HelpCenterScreen';

const Stack = createStackNavigator();

// Create a ref for the navigation container
const navigationRef = React.createRef();

export default function App() {
  useEffect(() => {
    // Reset to Login on every app start (forces fresh state)
    if (navigationRef.current) {
      navigationRef.current.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    }
  }, []);

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="MainTabs" component={Navbar} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="ChatDetail" component={ChatDetailScreen} />
        <Stack.Screen name="Features" component={FeaturesScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SplitExpenses" component={SplitExpensesScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Events" component={EventsScreen} options={{ headerShown: false }} />
        <Stack.Screen name="EventDetail" component={EventDetailScreen} />
        <Stack.Screen name="LiveStreaming" component={LiveStreamingScreen} />
        <Stack.Screen name="AppFeatures" component={AppFeaturesScreen} />
        <Stack.Screen name="Pricing" component={PricingScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ContactSupport" component={ContactSupportScreen} options={{ headerShown: false }} />
        <Stack.Screen name="HelpCenter" component={HelpCenterScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Notifications" component={NotificationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Dash" component={DashboardPage} />
        <Stack.Screen name="Schedule" component={SchedulePage} />
        <Stack.Screen name="Team" component={TeamManagementScreen} />
             <Stack.Screen name="Opponent" component={FindOpponentsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}