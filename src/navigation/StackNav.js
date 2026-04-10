import React from 'react';
// import { Text, TouchableOpacity, Image, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// IMPORTED SCREENS:

import HomeScreen from '../screens/main/HomeScreen.js';
import LoginScreen from '../screens/auth/LoginScreen.js';

const Stack = createNativeStackNavigator();

export default function StackNav() {
    return (
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Home" component={HomeScreen} />
        </Stack.Navigator>
    );
}