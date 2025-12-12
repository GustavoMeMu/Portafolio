import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform, Dimensions } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context"; 

const { width } = Dimensions.get("window");
// Definir un punto de quiebre (breakpoint) para la responsividad
const BREAKPOINT = 768;
const IS_MOBILE = width < BREAKPOINT;

const NAV_ITEMS = [
  { label: "Inicio", route: "Home" },
  { label: "Proyectos", route: "Proyectos" },
  { label: "Acerca de mi", route: "Acerca" },
];

export default function Header() {
  const navigation = useNavigation();
  const route = useRoute();

  return (
    <SafeAreaView edges={['top']} style={styles.wrapper}>
      <View style={styles.brand}>
        <Text style={styles.brandText}> HELLO WORLD!</Text>
        <Text style={styles.brandSub}>Portafolio Actualizado - By Gustavo</Text>
      </View>
      <View style={styles.nav}>
        {NAV_ITEMS.map((item) => {
          const active = route.name === item.route;
          return (
            <TouchableOpacity
              key={item.route}
              style={[styles.navBtn, active && styles.navBtnActive]}
              onPress={() => navigation.navigate(item.route)}
            >
              <Text style={[styles.navText, active && styles.navTextActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    backgroundColor: "#0f0b1e",
    borderBottomColor: "#6a4cff",
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    // En móvil, agregamos un poco de padding inferior extra para separar
    paddingBottom: IS_MOBILE ? 10 : 12, 
    paddingTop: IS_MOBILE ? 8 : 12, // Reducir un poco el padding superior en móvil
    flexDirection: "row",
    alignItems: IS_MOBILE ? "flex-start" : "center", // Alinear arriba para que la marca y la navegación envuelta no choquen
    justifyContent: "space-between",
    // IMPORTANTE: Permitir que el wrapper se envuelva si el contenido es demasiado largo
    flexWrap: 'wrap', 
  },
  brand: {
    flexDirection: "column",
    // IMPORTANTE: Asegurarse de que la marca ocupe su espacio
    marginBottom: IS_MOBILE ? 8 : 0, 
  },
  brandText: {
    color: "#bcbcff",
    fontSize: IS_MOBILE ? 18 : 22, // Reducir tamaño en móvil
    fontWeight: "700",
    letterSpacing: 1.2
  },
  brandSub: {
    color: "#7f75ff",
    fontSize: IS_MOBILE ? 10 : 12, // Reducir tamaño en móvil
    fontWeight: "500"
  },
  nav: {
    flexDirection: "row",
    gap: 8,
    // ESTO ES CLAVE: Permite que los elementos salten a la siguiente línea
    flexWrap: 'wrap', 
    // Asegurar que la navegación ocupe el resto del espacio en una sola línea o toda la línea de abajo
    // flex: 1, 
    justifyContent: IS_MOBILE ? 'flex-start' : 'flex-end',
    // Si la pantalla es móvil, ocupa todo el ancho restante
    width: IS_MOBILE ? '100%' : 'auto', 
  },
  navBtn: {
    paddingHorizontal: 10, // Un poco menos de padding en móvil
    paddingVertical: 6, // Un poco menos de padding en móvil
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "transparent"
  },
  navBtnActive: {
    borderColor: "#6a4cff",
    backgroundColor: "#181232"
  },
  navText: {
    color: "#cfcfff",
    fontSize: IS_MOBILE ? 12 : 14 // Reducir tamaño en móvil
  },
  navTextActive: {
    color: "#ffffff"
  }
});