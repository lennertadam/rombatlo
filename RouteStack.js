import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from './screens/HomeScreen'
import AboutScreen from './screens/AboutScreen'
import RhombusScreen from './screens/RhombusScreen'

const Stack = createNativeStackNavigator()

const RouteStack = () => {
  return (
    <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Rhombus" component={RhombusScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
    </Stack.Navigator>
  )
}

export default RouteStack