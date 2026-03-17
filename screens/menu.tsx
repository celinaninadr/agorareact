import React, { useEffect } from "react"
import { auth } from "../firebaseConfig"
import { signOut } from "firebase/auth"
import { onAuthStateChanged } from "firebase/auth"
import { View, Text, Button, StyleSheet } from "react-native"
export default function Menu({ navigation, route }) {
  // const { email } = route.params;
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigation.replace("pageConnexion")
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
  return (
    <View style={styles.viewStyle}>
      <Text>Menu</Text>
      <Text>Connecté : {auth.currentUser?.email}</Text>
      <Button
        color="gray"
        title="Gérer les genres"
        onPress={() => navigation.navigate("pageGererLesGenres")}
      />
      <Button
        color="gray"
        title="Gérer les plateformes"
        onPress={() => navigation.navigate("pageGererLesPlateformes")}
      />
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
        title="Gérer les jeux"
        onPress={() => navigation.navigate("pageGererLesJeux")}
      />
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
