import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, TextInput, Alert, Vibration } from "react-native";
import { auth } from "../firebaseConfig";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";

export default function Connexion({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    // Force sign-out on the login screen so the user always has to authenticate
    if (auth.currentUser) {
      signOut(auth).catch(() => {
        // Ignore sign-out errors here; user can still log in normally
      });
    }
  }, []);

  const handleLogin = () => {
    if (!email.trim() || !password) {
      Alert.alert(
        "Champs manquants",
        "Veuillez renseigner l'email et le mot de passe.",
      );
      return;
    }

    // Debug: vérifier que le bouton est bien déclenché
    console.log("handleLogin", { email, password });

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        navigation.navigate("pageMenu", { email });
      })
      .catch((error) => {
        Vibration.vibrate();
        Alert.alert("Erreur de connexion", error.message);
      });
  };
  return (
    <View style={styles.viewStyle}>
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
  viewStyle: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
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
