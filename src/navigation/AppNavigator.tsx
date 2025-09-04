import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import HomeScreen from '../screens/HomeScreen';
import ScheduleScreen from '../screens/ScheduleScreen';
// import HistoryScreen from '../screens/HistoryScreen';
// import SettingsScreen from '../screens/SettingsScreen';

import { colors } from '../styles/colors';
import { RootTabParamList } from '../navigation/navigationTypes'; // <- import types


const Tab = createBottomTabNavigator<RootTabParamList>();

const AppNavigator: React.FC = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName: string;

                        switch (route.name) {
                            case 'Home':
                                iconName = focused ? 'home' : 'home-outline';
                                break;
                            case 'Schedule':
                                iconName = focused ? 'calendar-plus' : 'calendar-plus-outline';
                                break;
                            case 'History':
                                iconName = focused ? 'history' : 'history';
                                break;
                            case 'Settings':
                                iconName = focused ? 'cog' : 'cog-outline';
                                break;
                            default:
                                iconName = 'circle';
                        }

                        return <Icon name={iconName} size={size} color={color} />;
                    },
                    tabBarActiveTintColor: colors.primary,
                    tabBarInactiveTintColor: colors.mediumGray,
                    tabBarStyle: {
                        backgroundColor: colors.background,
                        borderTopWidth: 1,
                        borderTopColor: colors.lightGray,
                    },
                    headerStyle: {
                        backgroundColor: colors.primary,
                    },
                    headerTintColor: colors.onPrimary,
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                })}
            >

                <Tab.Screen name="Home" component={HomeScreen} />
                <Tab.Screen name="Schedule" component={ScheduleScreen} />

            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;



