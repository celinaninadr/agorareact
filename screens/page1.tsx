import { StatusBar } from 'expo-status-bar';
import React, { useState } from "react";

import { Button, TextInput, Image, StyleSheet, Text, View, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { auth } from "../firebaseConfig.js";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Page1Screen() {
    const navigation = useNavigation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                navigation.navigate("page2", { email });
            })
            .catch((error) => {
                Alert.alert("Erreur de connexion", error.message);
            });
    };

    return (
        <View style={styles.container}>
            <Text>Connexion</Text>
            <TextInput
                placeholder="Adresse e-mail"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                style={styles.input}
            />
            <TextInput
                placeholder="Mot de passe"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={styles.input}
            />
            <Button color="gray" title="Se connecter" onPress={handleLogin} />
        </View>

    );
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    inputStyle: {
        width: "80%",
        height: 45,
        backgroundColor: "white",
        borderRadius: 8,
        paddingHorizontal: 12,
        marginVertical: 8,
    },
    input: {
        width: "80%",
        height: 40,
        borderColor: "gray",
        borderWidth: 1,
        paddingHorizontal: 8,
        marginVertical: 10,
        backgroundColor: "white",
    },

});
