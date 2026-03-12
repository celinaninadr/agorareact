import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
export default function Menu({ navigation }) {
    return (
        <View style={styles.viewStyle}>
            <Text>Menu</Text>

            <Button color="gray" title="Gérer les genres" onPress={() => navigation.navigate("pageGererLesGenres")} />
            <Button color="gray" title="Gérer les plateformes" onPress={() => navigation.navigate("pageGererLesPlateformes")}/>
            <Button color="gray" title="Gérer les pegis" onPress={() => navigation.navigate("pageGererLesPegis")} />
            <Button color="gray" title="Gérer les marques" onPress={() => navigation.navigate("pageGererLesMarques")} />
            <Button color="gray" title="Quitter" onPress={() => navigation.navigate("pageConnexion")} />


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