import React from 'react';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import Connexion from "./screens/connexion";
import Menu from "./screens/menu";
import GererLesGenres from "./screens/gererLesGenres";
import DetailGenre from "./screens/detailGenre";
import GererLesPegis from "./screens/gererLesPegis";
import DetailPegi from "./screens/detailPegi";
const Stack = createNativeStackNavigator();
function MainStack() {
  return (
    <Stack.Navigator id="main-stack" initialRouteName="pageConnexion" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="pageConnexion" component={Connexion} />
      <Stack.Screen name="pageMenu" component={Menu} />
      {/* Genre */}
      <Stack.Screen name="pageGererLesGenres" component={GererLesGenres} />
      <Stack.Screen name="pageDetailGenre" component={DetailGenre} />
      {/* Pegi */}
      <Stack.Screen name="pageGererLesPegis" component={GererLesPegis} />
      <Stack.Screen name="pageDetailPegi" component={DetailPegi} />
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
