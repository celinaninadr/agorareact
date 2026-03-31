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

export default function EditMarque({ route, navigation }) {
  const marque = route?.params?.marque ?? null
  const [libMarque, setLibMarque] = useState("")

  useEffect(() => {
    if (marque?.libMarque) {
      setLibMarque(marque.libMarque)
    }
  }, [marque])

  const handleCreate = async () => {
    try {
      if (!libMarque.trim()) return
      const q = query(
        collection(db, "marques"),
        orderBy("idMarque", "desc"),
        limit(1),
      )
      const snapshot = await getDocs(q)
      let newId = 1
      if (!snapshot.empty) {
        const highestMarque = snapshot.docs[0].data()
        newId = highestMarque.idMarque + 1
      }
      await addDoc(collection(db, "marques"), {
        idMarque: newId,
        libMarque,
      })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur create marque :", error)
    }
  }

  const handleUpdate = async () => {
    try {
      if (!marque) return
      if (!libMarque.trim()) return
      const marqueRef = doc(db, "marques", marque.id)
      await updateDoc(marqueRef, { libMarque })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur update marque :", error)
    }
  }

  const handleDelete = async () => {
    try {
      if (!marque) return
      const marqueRef = doc(db, "marques", marque.id)
      await deleteDoc(marqueRef)
      navigation.goBack()
    } catch (error) {
      console.log("Erreur delete marque :", error)
    }
  }

  return (
    <View style={styles.viewStyle}>
      <Text style={styles.title}>
        {marque ? "Modifier la marque" : "Créer une marque"}
      </Text>
      <TextInput
        style={styles.input}
        value={libMarque}
        onChangeText={setLibMarque}
        placeholder="Libellé de la marque"
      />
      {marque ? (
        <>
          <Button title="Modifier" onPress={handleUpdate} />
          <Button title="Supprimer" color="red" onPress={handleDelete} />
        </>
      ) : (
        <Button title="Créer" onPress={handleCreate} />
      )}
      <Button
        color="gray"
        title="Retour à la liste des marques"
        onPress={() => navigation.navigate("pageGererLesMarques")}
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
