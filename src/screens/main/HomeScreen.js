import React, { useContext } from 'react';
import { Text, View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemeContext } from '../../context/ThemeContext';

export default function HomeScreen({ navigation }) {
    const { theme, isDark, toggleTheme } = useContext(ThemeContext);
    const styles = homeStyles(theme);
    return (
        <View style={styles.container}>
            <Text style={styles.text}>This is the HomeScreen!</Text>
        </View>
    );
}

const homeStyles = (theme) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.bg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: theme.text,
        fontSize: 20,
        fontWeight: 'bold',
    },
});