import React from "react"
import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native"
export default function Detailplateforme({ route, navigation }) {
  const { plateforme } = route.params
  return (
    <View style={styles.viewStyle}>
      <Text>Fiche de la plateforme</Text>
      <Button
        color="gray"
        title="Retour à la liste des plateformes"
        onPress={() => navigation.navigate("pageGererLesPlateformes")}
      />
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("page3", { plateforme: item })}
      >
        <Text style={styles.title}>{plateforme.libplateforme}</Text>
        <Text style={styles.text}>ID : {plateforme.idplateforme}</Text>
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
})
