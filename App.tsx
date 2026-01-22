import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import SIPCalculator from './src/components/SIPCalculator';
import CompoundCalculator from './src/components/CompoundCalculator';
import CompanyLogo from './src/components/CompanyLogo';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap;

              if (route.name === 'SIP') {
                iconName = focused ? 'trending-up' : 'trending-up-outline';
              } else {
                iconName = focused ? 'calculator' : 'calculator-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {
              height: 70,
              paddingBottom: 10,
              paddingTop: 10,
            },
            tabBarLabelStyle: {
              fontSize: 14,
              fontWeight: '600',
            },
            headerStyle: {
              backgroundColor: '#007AFF',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
              fontSize: 20,
            },
            headerTitle: () => <CompanyLogo size="small" companyName="Effer Calculators" />,
          })}
        >
          <Tab.Screen
            name="SIP"
            component={SIPCalculator}
            options={{
              title: 'SIP Calculator',
              tabBarLabel: 'SIP',
            }}
          />
          <Tab.Screen
            name="Compound"
            component={CompoundCalculator}
            options={{
              title: 'Compound Interest',
              tabBarLabel: 'Compound',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </>
  );
}
