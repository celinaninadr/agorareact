import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
export default function DetailGenre({ navigation }) {
    return (
        <View style={styles.viewStyle}>
            <Text>Fiche du genre</Text>
            <Button
                color="gray"
                title="Retour à la liste des genres"
                onPress={() => navigation.navigate("pageGererLesGenres")}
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
});
