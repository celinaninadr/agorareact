import React from "react"
import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native"
export default function Detailjeu({ route, navigation }) {
  const { jeu } = route.params
  return (
    <View style={styles.viewStyle}>
      <Text>Fiche du jeu</Text>
      <Button
        color="gray"
        title="Retour à la liste des jeux"
        onPress={() => navigation.navigate("pageGererLesJeux")}
      />
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("page3", { jeu: item })}
      >
        <Text style={styles.text}>Prix : {jeu.prix}</Text>
        <Text style={styles.text}>Référence : {jeu.refJeux}</Text>
      </TouchableOpacity>
    </View>
  )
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
    marginTop: 20,
  },
})
