import { StatusBar } from 'expo-status-bar';
import { useState } from "react";
import { Button, TextInput, Image, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Page1Screen() {
  const navigation = useNavigation();
  const afficheMessage = () => {
    alert(`Formulaire envoyé\nEmail : ${email}`);
  };

  const [email, setEmail] = useState("");
  return (
    <View style={styles.container}>
      <Text> Page 1 </Text>
      <Image
        source={{ uri: "https://yn.free.nf/wp/wp-content/uploads/2024/12/logo-btssio.png" }}
        style={{ width: 400, height: 200 }}
      />
      <Button color="gray" title="vers page 2" onPress={() => navigation.navigate("page2", { email })} />

      <StatusBar style="auto" />
      <TextInput style={styles.inputStyle} placeholder="Adresse e-mail" keyboardType="email-address"
        autoCapitalize="none" autoCorrect={false} value={email} onChangeText={setEmail} />
      <TextInput placeholder="Mot de passe" secureTextEntry />
      <Button title="envoyer" onPress={afficheMessage} />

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
});
