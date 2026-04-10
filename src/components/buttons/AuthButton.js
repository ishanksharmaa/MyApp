import React, { useContext } from 'react';
import { Button, TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { ThemeContext } from '../../context/ThemeContext';
// import { useNavigation } from '@react-navigation/native';

// const navigation = useNavigation();

export default function AuthButton({ title, onPress }) {
    const { theme } = useContext(ThemeContext);
    const styles = authButtonStyles(theme);

    return (
        <TouchableOpacity style={styles.button} onPress={onPress}>
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const authButtonStyles = (theme) => StyleSheet.create({
    button: {
        width: 200,
        backgroundColor: theme.authButton,
        paddingVertical: 20,
        borderRadius: 8,
        marginTop: 100,
        alignItems: 'center',
    },
    text: {
        color: "#eee",
        fontSize: 18,
        fontWeight: 'bold',
    },
});