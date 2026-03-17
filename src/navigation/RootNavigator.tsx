/**
 * Root Navigator: Stack chứa bottom tab.
 */

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import HistoryScreen from '../screens/History';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="HomeTabs"
    >
      <Stack.Screen
        name="HomeTabs"
        component={HomeScreen}
        options={{ headerShown: false , headerTitleStyle: { fontWeight: '600' , fontSize: 16}}}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ headerShown: false , headerTitleStyle: { fontWeight: '600' , fontSize: 16}}}
      />
      <Stack.Screen
        name="History"
        component={HistoryScreen}
        options={{ headerShown: false , headerTitleStyle: { fontWeight: '600' , fontSize: 16}}}
      />
    </Stack.Navigator>
  );
}
