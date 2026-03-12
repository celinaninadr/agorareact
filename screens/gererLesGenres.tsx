import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
export default function GererLesGenres({ navigation }) {
    return (
        <View style={styles.viewStyle}>
            <Text>Gérer les Genres</Text>
            <Button
                color="gray"
                title="Retour au menu"
                onPress={() => navigation.navigate("pageMenu")}
            />
            <Button color="gray" title="Visualiser un genre" onPress={() => navigation.navigate("pageDetailGenre")} />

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
});