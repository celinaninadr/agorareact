import React from 'react';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import page2Component from "./screens/page2";
import page1Component from "./screens/page1";
const Stack = createNativeStackNavigator();
function MainStack() {
    return (
        <Stack.Navigator id="main-stack" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="page1" component={page1Component} />
            <Stack.Screen name="page2" component={page2Component} />
        </Stack.Navigator>
    );
}
export default function App() {
    return (
        <NavigationContainer>
            <MainStack />
        </NavigationContainer>
    );
}
