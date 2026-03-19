import React, { useState, useEffect } from "react"
import {
  View,
  Text,
  Button,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native"
import { db } from "../firebaseConfig"
import {
  addDoc,
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore"
export default function DetailGenre({ route, navigation }) {
  const genre = route?.params?.genre ?? null
  const [libGenre, setLibGenre] = useState("")
  const handleCreate = async () => {
    try {
      if (!libGenre.trim()) {
        return
      }
      const q = query(
        collection(db, "genres"),
        orderBy("idGenre", "desc"),
        limit(1),
      )
      const snapshot = await getDocs(q)
      let newId = 1 // valeur par défaut si aucun document
      if (!snapshot.empty) {
        const highestGenre = snapshot.docs[0].data()
        newId = highestGenre.idGenre + 1
      }
      console.log("Nouveau id :", newId)
      await addDoc(collection(db, "genres"), {
        idGenre: newId,
        libGenre: libGenre,
      })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur :", error)
    }
  }
  async function handleUpdate() {
    try {
      if (!libGenre.trim()) {
        return
      }
      await updateDoc(doc(db, "genres", genre.id), {
        libGenre: libGenre,
      })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur :", error)
    }
  }
  const handleDelete = async () => {
    try {
      await deleteDoc(doc(db, "genres", genre.id))
      navigation.goBack()
    } catch (error) {
      console.log("Erreur :", error)
    }
  }
  return (
    <View style={styles.viewStyle}>
      <Text style={styles.title}>
        {genre ? "Modifier du genre" : "Créer un genre"}
      </Text>
      {!genre && (
        <>
          <TextInput
            style={styles.input}
            value={libGenre}
            onChangeText={setLibGenre}
            placeholder="Libellé du genre"
          />
          <Button
            color="gray"
            title="Retour à la liste des genres"
            onPress={() => navigation.navigate("pageGererLesGenres")}
          />
        </>
      )}
      {genre ? (
        <>
          <TextInput
            style={styles.input}
            value={libGenre}
            onChangeText={setLibGenre}
            placeholder="Libellé du genre"
          />
          <Button title="Modifier" onPress={handleUpdate} />
          <Button title="Supprimer" color="red" onPress={handleDelete} />
          <Button
            color="gray"
            title="Retour à la liste des genres"
            onPress={() => navigation.navigate("pageGererLesGenres")}
          />
        </>
      ) : (
        <Button title="Créer" onPress={handleCreate} />
      )}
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
  input: {
    borderWidth: 1,
    borderColor: "black",
    width: "80%",
    padding: 10,
    marginBottom: 20,
    backgroundColor: "white",
  },
})
