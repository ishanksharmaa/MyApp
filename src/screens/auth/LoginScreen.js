import React, { useContext } from 'react';
import { Text, View, Button, StyleSheet } from 'react-native';
import AuthButton from '../../components/buttons/AuthButton';
import { ThemeContext } from '../../context/ThemeContext';
import ThemeButton from '../../components/buttons/ThemeButton';

export default function LoginScreen({navigation}) {
    const { theme } = useContext(ThemeContext);
    const styles = loginStyles(theme);

    const handleLogin = () => {
        navigation.navigate("Home");
    }

    return (
        <View style={styles.container}>
            <ThemeButton />
            <Text style={styles.text}>Login Screen</Text>

            <AuthButton title="Click to Login" onPress={handleLogin} />
        </View>
    );
}

const loginStyles = (theme) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.bg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: theme.text,
        fontSize: 30,
        fontWeight: 'bold',
        alignSelf: 'center',
        margin: 10,
    }
});