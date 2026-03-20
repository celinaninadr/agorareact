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
export default function Detailplateforme({ route, navigation }) {
  const plateforme = route?.params?.plateforme ?? null
  const [libPlateforme, setLibPlateforme] = useState("")
  const handleCreate = async () => {
    try {
      if (!libPlateforme.trim()) {
        return
      }
      const q = query(
        collection(db, "plateformes"),
        orderBy("idPlateforme", "desc"),
        limit(1),
      )
      const snapshot = await getDocs(q)
      let newId = 1 // valeur par défaut si aucun document
      if (!snapshot.empty) {
        const highestplateforme = snapshot.docs[0].data()
        newId = highestplateforme.idPlateforme + 1
      }
      console.log("Nouveau id :", newId)
      await addDoc(collection(db, "plateformes"), {
        idPlateforme: newId,
        libPlateforme: libPlateforme,
      })
      navigation.goBack()
    } catch (error) {
      console.log("Erreur :", error)
    }
  }

  const handleUpdate = async () => {
    if (!libPlateforme.trim()) return
    const plateformeRef = doc(db, "plateformes", plateforme.id)
    await updateDoc(plateformeRef, {
      libPlateforme: libPlateforme,
    })
    navigation.goBack()
  }

  const handleDelete = async () => {
    try {
      await deleteDoc(doc(db, "plateformes", plateforme.id))
      navigation.goBack()
    } catch (error) {
      console.log("Erreur :", error)
    }
  }
  return (
    <View style={styles.viewStyle}>
      <Text style={styles.title}>
        {plateforme ? "Modifier la plateforme" : "Créer une plateforme"}
      </Text>
      {!plateforme && (
        <>
          <TextInput
            style={styles.input}
            value={libPlateforme}
            onChangeText={setLibPlateforme}
            placeholder="Libellé de la plateforme"
          />
          <Button
            color="gray"
            title="Retour à la liste des plateformes"
            onPress={() => navigation.navigate("pageGererLesPlateformes")}
          />
        </>
      )}
      {plateforme ? (
        <>
          <TextInput
            style={styles.input}
            value={libPlateforme}
            onChangeText={setLibPlateforme}
            placeholder="Libellé de la plateforme"
          />
          <Button title="Modifier" onPress={handleUpdate} />
          <Button title="Supprimer" color="red" onPress={handleDelete} />
          <Button
            color="gray"
            title="Retour à la liste des plateformes"
            onPress={() => navigation.navigate("pageGererLesPlateformes")}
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
