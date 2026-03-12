
import Connexion from "./screens/connexion";
import Menu from "./screens/menu";
import GererLesMarques from "./screens/gererLesMarques";
import DetailMarques from "./screens/detailMarques";
const Stack = createNativeStackNavigator();

function MainStack() {
  return (
    <Stack.Navigator
      id="main-stack"
      initialRouteName="pageConnexion"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="pageConnexion" component={Connexion} />
      <Stack.Screen name="pageMenu" component={Menu} />
      <Stack.Screen name="pageGererLesMarques" component={GererLesMarques} />
      <Stack.Screen name="pageDetailMarques" component={DetailMarques} />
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
