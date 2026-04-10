import React from "react"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { NavigationContainer } from "@react-navigation/native"
import Connexion from "./screens/connexion"
import Menu from "./screens/menu"
import GererLesPlateformes from "./screens/gererLesPlateformes"
import DetailPlateforme from "./screens/detailPlateforme"
import GererLesGenres from "./screens/gererLesGenres"
import DetailGenre from "./screens/detailGenre"
import GererLesPegis from "./screens/gererLesPegis"
import DetailPegi from "./screens/detailPegi"
import GererLesMarques from "./screens/gererLesMarques"
import DetailMarque from "./screens/detailMarques"
import GererLesJeux from "./screens/gererLesJeux"
import DetailJeu from "./screens/detailJeu"
import EditGenre from "./screens/editGenre"
import EditMarque from "./screens/editMarque"
import EditPegi from "./screens/editPegi"
import EditJeu from "./screens/editJeu"
import EditPlateforme from "./screens/editPlateforme"
import Camera from "./screens/camera"
import Localisation from "./screens/localisation"
import imagePicker from "./screens/imagePicker"


const Stack = createNativeStackNavigator()
function MainStack() {
  return (
    <Stack.Navigator
      id="main-stack"
      initialRouteName="pageConnexion"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="pageConnexion" component={Connexion} />
      <Stack.Screen name="pageMenu" component={Menu} />
      <Stack.Screen
        name="pageGererLesPlateformes"
        component={GererLesPlateformes}
      />
      <Stack.Screen name="pageDetailPlateforme" component={DetailPlateforme} />
      {/* Genre */}
      <Stack.Screen name="pageGererLesGenres" component={GererLesGenres} />
      <Stack.Screen name="pageDetailGenre" component={DetailGenre} />
      <Stack.Screen name="pageEditGenre" component={EditGenre} />
      {/* Pegi */}
      <Stack.Screen name="pageGererLesPegis" component={GererLesPegis} />
      <Stack.Screen name="pageDetailPegi" component={DetailPegi} />
      <Stack.Screen name="pageEditPegi" component={EditPegi} />
      {/* Marque */}
      <Stack.Screen name="pageGererLesMarques" component={GererLesMarques} />
      <Stack.Screen name="pageDetailMarque" component={DetailMarque} />
      <Stack.Screen name="pageEditMarque" component={EditMarque} />
      {/* Plateforme */}
      <Stack.Screen
        name="pageEditPlateforme"
        component={EditPlateforme}
      />
      {/* Jeu */}
      <Stack.Screen name="pageGererLesJeux" component={GererLesJeux} />
      <Stack.Screen name="pageDetailJeu" component={DetailJeu} />
      <Stack.Screen name="pageEditJeu" component={EditJeu} />
      <Stack.Screen name="pageCamera" component={Camera} />
      <Stack.Screen name="pageLocalisation" component={Localisation} />
      <Stack.Screen name="pageImagePicker" component={imagePicker} />
    </Stack.Navigator>
  )
}
export default function App() {
  return (
    <NavigationContainer>
      <MainStack />
    </NavigationContainer>
  )
}
