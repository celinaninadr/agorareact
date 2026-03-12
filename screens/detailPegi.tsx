import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
export default function DetailPegi({ route, navigation }) {
    const { pegi } = route.params;
    return (
        <View style={styles.viewStyle}>
            <Text>Fiche du pegi</Text>
            <Button
                color="gray"
                title="Retour à la liste des pegis"
                onPress={() => navigation.navigate("pageGererLesPegis")}
            />
            <View style={styles.card}>
                <Text style={styles.title}>{pegi?.libPegi || pegi?.libGenre || "N/A"}</Text>
                <Text style={styles.text}>Age limite : {pegi?.idPegi || pegi?.ageLimite || "N/A"}</Text>
            </View>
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
    title: {
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 20,
    },
    text: {
        fontSize: 18,
        marginBottom: 40,
    },
    card: {
        width: "100%",
        backgroundColor: "white",
        padding: 16,
        borderRadius: 10,
        marginTop: 20,
    },

});
