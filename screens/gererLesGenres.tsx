import React, { useEffect, useState, useCallback } from "react"
import {
  TouchableOpacity,
  View,
  Text,
  Button,
  StyleSheet,
  FlatList,
} from "react-native"
import { doc, getDoc, collection, getDocs } from "firebase/firestore"
import { db, auth } from "../firebaseConfig"
import { signOut, onAuthStateChanged } from "firebase/auth"
import { useFocusEffect } from "@react-navigation/native"
export default function Page2Screen({ route, navigation }) {
  const [genres, setGenres] = useState([])
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigation.replace("pageConnexion")
        return
      }
      try {
        const userDoc = await getDoc(doc(db, "utilisateurs", user.uid))
        if (userDoc.exists()) {
          setRole(userDoc.data().role)
        } else {
          setRole("inconnu")
        }
        const genresCol = collection(db, "genres")
        const genreSnapshot = await getDocs(genresCol)
        const genreList = genreSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        setGenres(genreList)
      } catch (error) {
        console.log("Erreur :", error)
      }
    })
    return unsubscribe
  }, [])

  const [role, setRole] = useState(null)

  return (
    <View style={styles.viewStyle}>
      <Text>Gérer les Genres {role === "admin" && " (admin)"}</Text>
      {role === "admin" && (
        <Button
          color="gray"
          title="Créer un genre"
          onPress={() => navigation.navigate("pageEditGenre")}
        />
      )}
      <FlatList
        data={genres}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("pageDetailGenre", { genre: item })
            }
          >
            <Text style={styles.cardText}>
              ID {item.idGenre} - {item.libGenre}
            </Text>
            {role === "admin" && (
              <Button
                title="Modifier"
                onPress={() =>
                  navigation.navigate("pageEditGenre", { genre: item })
                }
              />
            )}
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
