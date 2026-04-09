import 'react-native-gesture-handler';
// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import StackNav from './src/navigation/StackNav.js';
import { ThemeProvider } from './src/context/ThemeContext.js';

export default function App() {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <StackNav />
      </NavigationContainer>
    </ThemeProvider>
  );
}