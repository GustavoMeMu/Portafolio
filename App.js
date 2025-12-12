import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Home from "./screens/Home";
import Proyectos from "./screens/Proyectos";
import Acerca from "./screens/Acerca";
import Contacto from "./screens/Contacto";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer basename="/portafolioGustavo/">
        <StatusBar barStyle="light-content" />
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: "fade"
          }}
        >
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Proyectos" component={Proyectos} />
          <Stack.Screen name="Acerca" component={Acerca} />
          <Stack.Screen name="Contacto" component={Contacto} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}