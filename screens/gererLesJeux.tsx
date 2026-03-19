import React, { useEffect, useState } from "react"
import {
  TouchableOpacity,
  View,
  Text,
  Button,
  StyleSheet,
  FlatList,
} from "react-native"
import { collection, getDocs } from "firebase/firestore"
import { db, auth } from "../firebaseConfig"
import { signOut } from "firebase/auth"
export default function Page2Screen({ route, navigation }) {
  const [jeux, setjeux] = useState([])
  useEffect(() => {
    const fetchjeux = async () => {
      const jeuxCol = collection(db, "jeux")
      const jeuxnapshot = await getDocs(jeuxCol)
      const jeuList = jeuxnapshot.docs.map((doc) => doc.data())
      setjeux(jeuList)
    }
    fetchjeux()
  }, [])
  return (
    <View style={styles.viewStyle}>
      <Text>Gérer les jeux</Text>
      <FlatList
        data={jeux}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("pageDetailJeu", { jeu: item })}
          >
            <Text style={styles.cardTitle}>
              Prix : {item.prix}
              Référence {item.refJeux}
            </Text>
          </TouchableOpacity>
        )}
      />
      <Button
        color="gray"
        title="Retour au menu"
        onPress={() => navigation.navigate("pageMenu")}
      />
      <Button
        color="red"
        title="Quitter"
        onPress={async () => {
          await signOut(auth)
          navigation.replace("pageConnexion")
        }}
      />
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
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  item: { fontSize: 18, marginBottom: 10 },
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
})
