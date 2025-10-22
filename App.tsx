
import { Alert, ScrollView, StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useFakeUserData } from './useFakeUserData';
import { User } from './User';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    console.log(console.error);
  }, []);
  const users = useFakeUserData();
  return (
    <SafeAreaProvider>
      <ScrollView>

        {
          users.map(e =>
            (<User key={e.id} {...e} />))
        }

      </ScrollView>
    </SafeAreaProvider>
  );
}



export default App;
