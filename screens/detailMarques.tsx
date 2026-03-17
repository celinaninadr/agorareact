import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { auth } from "../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";

export default function DetailMarques({ route, navigation }) {
  const { marque } = route.params || {};

  if (!marque) {
    return (
      <View style={styles.viewStyle}>
        <Text>Marque introuvable.</Text>
        <Button
          color="gray"
          title="Retour à la liste des marques"
          onPress={() => navigation.navigate("pageGererLesMarques")}
        />
      </View>
    );
  }

  return (
    <View style={styles.viewStyle}>
      <Text>Fiche de la marque</Text>
      <Text style={styles.title}>{marque.libMarque}</Text>
      <Text style={styles.text}>ID : {marque.idMarque}</Text>
      <Button
        color="gray"
        title="Retour à la liste des marques"
        onPress={() => navigation.navigate("pageGererLesMarques")}
        
      />
    </View>
  );
}

const styles = StyleSheet.create({
  viewStyle: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 12,
    backgroundColor: "lightgreen",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 40,
  },
});
