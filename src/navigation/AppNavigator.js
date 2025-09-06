import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import NurseryScreen from '../screens/NurseryScreen';
import PrimaryScreen from '../screens/PrimaryScreen';
import SecondaryScreen from '../screens/SecondaryScreen';
import SearchScreen from '../screens/SearchScreen';
import DonateScreen from '../screens/DonateScreen';

// Import theme
import { LightTheme, DarkTheme, Colors } from '../utils/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Education stack navigators
const NurseryStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="NurseryHome" component={NurseryScreen} options={{ title: 'Nursery Education' }} />
  </Stack.Navigator>
);

const PrimaryStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="PrimaryHome" component={PrimaryScreen} options={{ title: 'Primary Education' }} />
  </Stack.Navigator>
);

const SecondaryStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="SecondaryHome" component={SecondaryScreen} options={{ title: 'Secondary Education' }} />
  </Stack.Navigator>
);

// Main tab navigator
const TabNavigator = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Nursery') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Primary') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'Secondary') {
            iconName = focused ? 'school' : 'school-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: isDark ? Colors.muted.dark : Colors.muted.light,
        tabBarStyle: {
          backgroundColor: isDark ? Colors.card.dark : Colors.card.light,
        },
        headerStyle: {
          backgroundColor: isDark ? Colors.card.dark : Colors.card.light,
        },
        headerTintColor: isDark ? Colors.text.dark : Colors.text.light,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Nursery" component={NurseryStack} options={{ headerShown: false }} />
      <Tab.Screen name="Primary" component={PrimaryStack} options={{ headerShown: false }} />
      <Tab.Screen name="Secondary" component={SecondaryStack} options={{ headerShown: false }} />
      <Tab.Screen name="Search" component={SearchScreen} />
    </Tab.Navigator>
  );
};

// Main stack navigator
const MainStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
    <Stack.Screen name="Donate" component={DonateScreen} options={{ title: 'Support Our Mission' }} />
  </Stack.Navigator>
);

// App navigator
export default function AppNavigator() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? DarkTheme : LightTheme;
  
  return (
    <NavigationContainer theme={theme}>
      <MainStack />
    </NavigationContainer>
  );
}