import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, FlatList } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig.js";
export default function Page2Screen({ route, navigation }) {
    const email = route?.params?.email ?? "";
    const [desserts, setDesserts] = useState([]);
    useEffect(() => {
        const fetchDesserts = async () => {
            const dessertsCol = collection(db, "desserts");
            const dessertSnapshot = await getDocs(dessertsCol);
            const dessertList = dessertSnapshot.docs.map((doc) => doc.data());
            setDesserts(dessertList);
        };
        fetchDesserts();
    }, []);
    return (
        <View style={styles.viewStyle}>
            <Text>Page 2</Text>
            <Text>Bienvenue {email}</Text>
            <Text style={styles.title}>Liste des desserts</Text>
            <FlatList
                data={desserts}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <Text style={styles.item}>
                        {item.idDessert} - {item.libelleDessert}
                    </Text>
                )}
            />
            <Button color="gray" title="vers page 1" onPress={() =>
                navigation.navigate("page1")} />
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
});