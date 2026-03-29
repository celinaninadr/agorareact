import React, { useEffect, useState, useCallback } from "react";
import {
  TouchableOpacity,
  View,
  Text,
  Button,
  StyleSheet,
  FlatList,
} from "react-native";
import { doc, collection, getDocs, getDoc } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";
import { signOut } from "firebase/auth";
import { useFocusEffect } from "@react-navigation/native";
import { onAuthStateChanged } from "firebase/auth";

export default function Page2Screen({ route, navigation }) {
  const [marques, setMarques] = useState([]);
  const [role, setRole] = useState(null);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigation.replace("pageConnexion");
        return;
      }
      try {
        const userDoc = await getDoc(doc(db, "utilisateurs", user.uid));
        if (userDoc.exists()) {
          setRole(userDoc.data().role);
        } else {
          setRole("inconnu");
        }
        const marquesCol = collection(db, "marques");
        const marqueSnapshot = await getDocs(marquesCol);
        const marqueList = marqueSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setMarques(marqueList);
      } catch (error) {
        console.log("Erreur :", error);
      }
    });
    return unsubscribe;
  }, []);
  return (
    <View style={styles.viewStyle}>
      <Text>Gérer les marques {role === "admin" && " (admin)"}</Text>

      {role === "admin" && <Button color="gray" title="Créer une marque" onPress={() => navigation.navigate("pageEditMarque")} />}

      <FlatList
        data={marques}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("pageDetailMarque", { marque: item })
            }
          >
            <Text style={styles.cardText}>
              ID {item.idMarque} - {item.libMarque}
            </Text>
            {role === "admin" && <Button title="Modifier" onPress={() => navigation.navigate("pageEditMarque", { marque: item })} />}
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
          await signOut(auth);
          navigation.replace("pageConnexion");
        }}
      />
    </View>
  );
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
});
