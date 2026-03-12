import React from 'react';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import Connexion from "./screens/connexion";
import Menu from "./screens/menu";
import GererLesPlateformes from "./screens/gererLesPlateformes"; 
import DetailPlateforme from "./screens/detailPlateforme";
const Stack = createNativeStackNavigator();
function MainStack() {
  return (
    <Stack.Navigator id="main-stack" initialRouteName="pageConnexion" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="pageConnexion" component={Connexion} />
      <Stack.Screen name="pageMenu" component={Menu} />
      <Stack.Screen name="pageGererLesPlateformes" component={GererLesPlateformes} />
      <Stack.Screen name="pageDetailPlateforme" component={DetailPlateforme} />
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
