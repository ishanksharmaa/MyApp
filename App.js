import 'react-native-gesture-handler';
// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import StackNav from './src/navigation/StackNav.js';
import { ThemeProvider } from './src/context/ThemeContext.js';
import { DataProvider } from './src/context/DataContext.js';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <DataProvider>
          <NavigationContainer>
            <StackNav />
          </NavigationContainer>
        </DataProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}