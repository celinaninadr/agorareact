import React, { useState, useEffect } from "react"
import { View, Text, Button, StyleSheet, TextInput } from "react-native"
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

export default function EditJeu({ route, navigation }) {
  const jeu = route?.params?.jeu ?? null
  const [refJeux, setRefJeux] = useState("")
  const [prix, setPrix] = useState("")

  useEffect(() => {
    if (jeu?.refJeux) {
      setRefJeux(jeu.refJeux)
    }
    if (jeu?.prix !== undefined && jeu?.prix !== null) {
      setPrix(String(jeu.prix))
    }
  }, [jeu])

  const handleCreate = async () => {
    try {
      if (!refJeux.trim() || !prix.trim()) return
      const priceValue = parseFloat(prix)
      if (Number.isNaN(priceValue)) return

      const q = query(
        collection(db, "jeux"),
        orderBy("idJeu", "desc"),
        limit(1),
      )
      const snapshot = await getDocs(q)
      let newId = 1
      if (!snapshot.empty) {
        const highestJeu = snapshot.docs[0].data()
        newId = highestJeu.idJeu + 1
      }
      await addDoc(collection(db, "jeux"), {
        idJeu: newId,
        refJeux,
        prix: priceValue,
      })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur create jeu :", error)
    }
  }

  const handleUpdate = async () => {
    try {
      if (!jeu || !refJeux.trim() || !prix.trim()) return
      const priceValue = parseFloat(prix)
      if (Number.isNaN(priceValue)) return
      const jeuRef = doc(db, "jeux", jeu.id)
      await updateDoc(jeuRef, { refJeux, prix: priceValue })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur update jeu :", error)
    }
  }

  const handleDelete = async () => {
    try {
      if (!jeu) return
      const jeuRef = doc(db, "jeux", jeu.id)
      await deleteDoc(jeuRef)
      navigation.goBack()
    } catch (error) {
      console.log("Erreur delete jeu :", error)
    }
  }

  return (
    <View style={styles.viewStyle}>
      <Text style={styles.title}>
        {jeu ? "Modifier le jeu" : "Créer un jeu"}
      </Text>
      <TextInput
        style={styles.input}
        value={refJeux}
        onChangeText={setRefJeux}
        placeholder="Référence du jeu"
      />
      <TextInput
        style={styles.input}
        value={prix}
        onChangeText={setPrix}
        keyboardType="decimal-pad"
        placeholder="Prix"
      />
      {jeu ? (
        <>
          <Button title="Modifier" onPress={handleUpdate} />
          <Button title="Supprimer" color="red" onPress={handleDelete} />
        </>
      ) : (
        <Button title="Créer" onPress={handleCreate} />
      )}
      <Button
        color="gray"
        title="Retour à la liste des jeux"
        onPress={() => navigation.navigate("pageGererLesJeux")}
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
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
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
