import React, { useEffect, useState } from "react"
import { auth } from "../firebaseConfig"
import { signOut } from "firebase/auth"
import { onAuthStateChanged } from "firebase/auth"
import { View, Text, Button, StyleSheet } from "react-native"
import { doc, getDoc, collection, getDocs } from "firebase/firestore"
export default function Menu({ navigation, route }) {
  // const { email } = route.params;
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
          console.log("Document utilisateur introuvable !")
          setRole("inconnu")
        }
      } catch (error) {
        console.log("Erreur lecture Firestore :", error)
      }
    })
    return unsubscribe
  }, [])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      navigation.replace("pageConnexion")
    } catch (error) {
      console.log("Erreur déconnexion :", error)
    }
  }

  const [role, setRole] = useState(null)

  return (
    <View style={styles.viewStyle}>
      <Text>Menu</Text>
      <Text>
        Connecté : {auth.currentUser?.email} {role === "admin" && " (admin)"}
      </Text>
      <Button
        color="gray"
        title="Gérer les jeux"
        onPress={() => navigation.navigate("pageGererLesJeux")}
      />
      <Button
        color="gray"
        title="Gérer les genres"
        onPress={() => navigation.navigate("pageGererLesGenres")}
      />
      {role === "admin" && (
        <>
          <Button
            color="gray"
            title="Gérer les pegis"
            onPress={() => navigation.navigate("pageGererLesPegis")}
          />
          <Button
            color="gray"
            title="Gérer les marques"
            onPress={() => navigation.navigate("pageGererLesMarques")}
          />
          <Button
            color="gray"
            title="Gérer les plateformes"
            onPress={() => navigation.navigate("pageGererLesPlateformes")}
          />
        </>
      )}
      <Button color="#b00020" title="Quitter" onPress={handleLogout} />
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
})
