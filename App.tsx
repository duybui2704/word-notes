/**
 * WorkNotesApp - Ứng dụng ghi chú công việc
 * @format
 */

import { RealmProvider } from '@realm/react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { Note, WorkTask } from './src/realm';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <RealmProvider schema={[Note, WorkTask]}>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </RealmProvider>
    </SafeAreaProvider>
  );
}

export default App;
