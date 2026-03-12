import React from "react";
import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native";
export default function DetailGenre({ route, navigation }) {
  const { genre } = route.params;
  return (
    <View style={styles.viewStyle}>
      <Text>Fiche du marques</Text>
      <Button
        color="gray"
        title="Retour à la liste des marques"
        onPress={() => navigation.navigate("pageGererLesMarques")}
      />
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("page3", { marque: item })}
      >
        <Text style={styles.title}>{genre.libMarque}</Text>
        <Text style={styles.text}>ID : {genre.idMarque}</Text>
      </TouchableOpacity>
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
  card: {
    width: "100%",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3, // Android
  },
  cardText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
