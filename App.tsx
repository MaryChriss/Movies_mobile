import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import MainTabs from './src/components/MainTabs';
import MovieDetails from './src/screens/MovieDetails';
import Settings from './src/screens/SettingsScreen';
import MovieForm from './src/screens/MovieFormScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
          <Stack.Screen name='MainTabs' component={MainTabs} options={{ headerShown: false}}/>
          <Stack.Screen name='MovieDetailsScreen' component={MovieDetails} options={{}}/>
          <Stack.Screen name='MovieForm' component={MovieForm} options={{}}/>
          
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
