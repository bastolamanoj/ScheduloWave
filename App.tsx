import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import HomeScreen from './src/screens/HomeScreen';
import ScheduleScreen from './src/screens/ScheduleScreen';
// import HistoryScreen from './src/screens/HistoryScreen';
// import SettingsScreen from './src/screens/SettingsScreen';
import { RootTabParamList } from './src/navigation/navigationTypes';

// type RootTabParamList = {
//   Home: undefined;
//   Schedule: undefined;
//   History: undefined;
//   Settings: undefined;
// };

const Tab = createBottomTabNavigator<RootTabParamList>();

const App: React.FC = () => {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: string = '';
              switch (route.name) {
                case 'Home':
                  iconName = 'home';
                  break;
                case 'Schedule':
                  iconName = 'calendar-plus';
                  break;
                case 'History':
                  iconName = 'history';
                  break;
                case 'Settings':
                  iconName = 'cog';
                  break;
              }
              return <Icon name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#6200EE',
            tabBarInactiveTintColor: 'gray',
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Schedule" component={ScheduleScreen} />
          {/* <Tab.Screen name="History" component={HistoryScreen} />
          <Tab.Screen name="Settings" component={SettingsScreen} /> */}
        </Tab.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
};

export default App;
