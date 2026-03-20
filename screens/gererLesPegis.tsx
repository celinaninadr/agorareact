import React, { useEffect, useState } from "react";
import {
  TouchableOpacity,
  View,
  Text,
  Button,
  StyleSheet,
  FlatList,
} from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";
import { signOut } from "firebase/auth";
export default function Page2Screen({ route, navigation }) {
  const [pegis, setPegis] = useState([]);
  useEffect(() => {
    const fetchPegis = async () => {
      const pegisCol = collection(db, "pegis");
      const pegiSnapshot = await getDocs(pegisCol);
      const pegiList = pegiSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPegis(pegiList);
    };
    fetchPegis();
  }, []);
  return (
    <View style={styles.viewStyle}>
      <Text>Gérer les pegis</Text>
      <Button
        color="gray"
        title="Créer un Pegi"
        onPress={() => navigation.navigate("pageEditPegi")}
      />
      <FlatList
        data={pegis}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("pageDetailPegi", { pegi: item })
            }
          >
            <Text style={styles.cardTitle}>
              ID {item.libPegi} - {item.ageLimite} ans
            </Text>
            <Button
              title="Modifier"
              onPress={() => navigation.navigate("pageEditPegi", { pegi: item })}
            />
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
