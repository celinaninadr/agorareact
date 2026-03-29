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

export default function EditPegi({ route, navigation }) {
  const pegi = route?.params?.pegi ?? null
  const [libPegi, setLibPegi] = useState("")
  const [ageLimite, setAgeLimite] = useState("")

  useEffect(() => {
    if (pegi?.libPegi) setLibPegi(pegi.libPegi)
    if (pegi?.ageLimite !== undefined && pegi?.ageLimite !== null)
      setAgeLimite(String(pegi.ageLimite))
  }, [pegi])

  const handleCreate = async () => {
    try {
      if (!libPegi.trim() || !ageLimite.trim()) return
      const age = parseInt(ageLimite, 10)
      if (Number.isNaN(age)) return

      const q = query(
        collection(db, "pegis"),
        orderBy("idPegi", "desc"),
        limit(1),
      )
      const snapshot = await getDocs(q)
      let newId = 1
      if (!snapshot.empty) {
        const highest = snapshot.docs[0].data()
        newId = highest.idPegi + 1
      }
      await addDoc(collection(db, "pegis"), {
        idPegi: newId,
        libPegi,
        ageLimite: age,
      })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur create pegi :", error)
    }
  }

  const handleUpdate = async () => {
    try {
      if (!pegi || !libPegi.trim() || !ageLimite.trim()) return
      const age = parseInt(ageLimite, 10)
      if (Number.isNaN(age)) return
      const pegiRef = doc(db, "pegis", pegi.id)
      await updateDoc(pegiRef, { libPegi, ageLimite: age })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur update pegi :", error)
    }
  }

  const handleDelete = async () => {
    try {
      if (!pegi) return
      const pegiRef = doc(db, "pegis", pegi.id)
      await deleteDoc(pegiRef)
      navigation.goBack()
    } catch (error) {
      console.log("Erreur delete pegi :", error)
    }
  }

  return (
    <View style={styles.viewStyle}>
      <Text style={styles.title}>{pegi ? "Modifier le Pegi" : "Créer un Pegi"}</Text>
      <TextInput
        style={styles.input}
        value={libPegi}
        onChangeText={setLibPegi}
        placeholder="Libellé Pegi"
      />
      <TextInput
        style={styles.input}
        value={ageLimite}
        onChangeText={setAgeLimite}
        keyboardType="numeric"
        placeholder="Age limite"
      />
      {pegi ? (
        <>
          <Button title="Modifier" onPress={handleUpdate} />
          <Button title="Supprimer" color="red" onPress={handleDelete} />
        </>
      ) : (
        <Button title="Créer" onPress={handleCreate} />
      )}
      <Button
        color="gray"
        title="Retour à la liste des pegis"
        onPress={() => navigation.navigate("pageGererLesPegis")}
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
