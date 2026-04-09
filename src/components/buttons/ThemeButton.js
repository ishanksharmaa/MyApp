import React, { useContext } from 'react';
import { TouchableOpacity, View, Image, Text, Button, StyleSheet } from 'react-native';
import Icon from '../common/Icon';
import { ThemeContext } from '../../context/ThemeContext';

export default function ThemeButton() {
    const { theme, isDark, toggleTheme } = useContext(ThemeContext);
    const styles = themeButtonStyles(theme);
    return (
        // <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={toggleTheme}>
                <Icon name={isDark ? 'sunny' : 'moon'} color='#eee' />
                <Text style={styles.text}>{isDark ? 'Light Theme' : 'Dark Theme'}</Text>
            </TouchableOpacity>
        // </View>
    );
}

const themeButtonStyles = (theme) => StyleSheet.create({
    button: {
        backgroundColor: theme.themeButton,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: 200,
        padding: 20,
        gap: 10,
    },
    text: {
        color: "#eee",
        fontSize: 18,
        fontWeight: 'bold',
    }
});