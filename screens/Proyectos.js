import React, { useEffect, useRef } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  Animated,
  Linking // <-- Importación necesaria para abrir enlaces
} from "react-native";
import Header from "../componentes/Header";
import Footer from "../componentes/Footer";
import HackerText from "../componentes/HackerText";

const { width } = Dimensions.get("window");

// 1. Array 'proyectos' actualizado con tu información
const proyectos = [
  {
    title: "ApiDroplet (Gestión de Proyectos)",
    stack: "React Native, Node.js, Mongoose, JWT",
    desc: "Plataforma para el manejo y seguimiento de proyectos con autenticación segura.",
    link: "https://github.com/GustavoMeMu/ApiDroplet"
  },
  {
    title: "Spotify Clone (UI/UX)",
    stack: "React Native, Expo, Redux, Diseño Responsivo",
    desc: "Clon de la interfaz de usuario de Spotify, explorando animaciones y navegación compleja.",
    link: "https://github.com/GustavoMeMu/SpotifyReactNative"
  },
  {
    title: "ExamenApi (API REST Simple)",
    stack: "Node.js, Express, MongoDB",
    desc: "API RESTful de ejemplo con endpoints CRUD básicos para realizar pruebas de consumo.",
    link: "https://github.com/GustavoMeMu/ExamenApi"
  },
  {
    title: "ReactFormulaUno (Web App)",
    stack: "React, Hooks, Fetch API, F1 API",
    desc: "Aplicación web que consume una API de Fórmula 1 para mostrar clasificaciones y resultados históricos.",
    link: "https://github.com/GustavoMeMu/ReactFormulaUno"
  },
  {
    title: "GameDBZ (Videojuego Simple)",
    stack: "JavaScript, HTML5 Canvas, Lógica de Juego",
    desc: "Juego simple temático de Dragon Ball Z desarrollado en JavaScript puro.",
    link: "https://github.com/GustavoMeMu/GameDBZ"
  }
];

// Función para manejar la apertura de enlaces
const handleLinkPress = (url) => {
  Linking.openURL(url).catch((err) => console.error("No se pudo abrir el enlace", err));
};

export default function Proyectos() {
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, [fade]); // Se incluye 'fade' como dependencia para buena práctica

  return (
    <View style={styles.screen}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        <Animated.View style={[styles.header, { opacity: fade }]}>
          <HackerText text="Proyectos Destacados" speed={18} style={styles.title} />
          <Text style={styles.subtitle}>Una selección de mis trabajos en React Native y más.</Text>
        </Animated.View>

        <View style={styles.grid}>
          {proyectos.map((p) => (
            // 2. Envolver la tarjeta con TouchableOpacity y usar handleLinkPress
            <TouchableOpacity 
              key={p.title} 
              style={styles.card}
              onPress={() => handleLinkPress(p.link)} // <-- Llama a la función con el enlace
            >
              <Text style={styles.cardTitle}>{p.title}</Text>
              <Text style={styles.cardStack}>{p.stack}</Text>
              <Text style={styles.cardDesc}>{p.desc}</Text>
              <View style={styles.cardBtn}>
                <Text style={styles.cardBtnText}>Ver Repositorio</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <Footer />
    </View>
  );
}

const PAD = width >= 768 ? 32 : 16;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0a0a12"
  },
  content: {
    paddingHorizontal: PAD,
    paddingVertical: PAD
  },
  header: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#121226",
    borderColor: "#2a2357",
    borderWidth: 1,
    marginBottom: 16
  },
  title: {
    fontSize: width >= 768 ? 24 : 20,
    fontWeight: "800",
    color: "#cfcfff",
    marginBottom: 6
  },
  subtitle: {
    color: "#b3adff"
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12
  },
  card: {
    // La tarjeta es ahora un componente táctil (TouchableOpacity)
    width: width >= 768 ? "31%" : "100%", 
    backgroundColor: "#1a1533",
    borderColor: "#3a2d6e",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    // Estilo al presionar (opcional, React Native lo maneja automáticamente)
  },
  cardTitle: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 16,
    marginBottom: 4
  },
  cardStack: {
    color: "#9e98ff",
    fontWeight: "700",
    marginBottom: 6
  },
  cardDesc: {
    color: "#cfcfff",
    marginBottom: 10
  },
  cardBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#6a4cff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8
  },
  cardBtnText: {
    color: "#fff",
    fontWeight: "700"
  }
});