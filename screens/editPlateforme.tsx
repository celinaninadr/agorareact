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

export default function EditPlateforme({ route, navigation }) {
  const plateforme = route?.params?.plateforme ?? null
  const [libPlateforme, setLibPlateforme] = useState("")

  useEffect(() => {
    if (plateforme?.libPlateforme) {
      setLibPlateforme(plateforme.libPlateforme)
    }
  }, [plateforme])

  const handleCreate = async () => {
    try {
      if (!libPlateforme.trim()) return
      const q = query(
        collection(db, "plateformes"),
        orderBy("idPlateforme", "desc"),
        limit(1),
      )
      const snapshot = await getDocs(q)
      let newId = 1
      if (!snapshot.empty) {
        const highestPlateforme = snapshot.docs[0].data()
        newId = highestPlateforme.idPlateforme + 1
      }
      await addDoc(collection(db, "plateformes"), {
        idPlateforme: newId,
        libPlateforme,
      })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur create plateforme :", error)
    }
  }

  const handleUpdate = async () => {
    try {
      if (!plateforme) return
      if (!libPlateforme.trim()) return
      const plateformeRef = doc(db, "plateformes", plateforme.id)
      await updateDoc(plateformeRef, { libPlateforme })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur update plateforme :", error)
    }
  }

  const handleDelete = async () => {
    try {
      if (!plateforme) return
      const plateformeRef = doc(db, "plateformes", plateforme.id)
      await deleteDoc(plateformeRef)
      navigation.goBack()
    } catch (error) {
      console.log("Erreur delete plateforme :", error)
    }
  }

  return (
    <View style={styles.viewStyle}>
      <Text style={styles.title}>
        {plateforme ? "Modifier la plateforme" : "Créer une plateforme"}
      </Text>
      <TextInput
        style={styles.input}
        value={libPlateforme}
        onChangeText={setLibPlateforme}
        placeholder="Libellé de la plateforme"
      />
      {plateforme ? (
        <>
          <Button title="Modifier" onPress={handleUpdate} />
          <Button title="Supprimer" color="red" onPress={handleDelete} />
        </>
      ) : (
        <Button title="Créer" onPress={handleCreate} />
      )}
      <Button
        color="gray"
        title="Retour à la liste des plateformes"
        onPress={() => navigation.navigate("pageGererLesPlateformes")}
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
