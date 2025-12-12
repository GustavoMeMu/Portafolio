import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
  Modal
} from "react-native";
import Header from "../componentes/Header";
import Footer from "../componentes/Footer";
import HackerText from "../componentes/HackerText";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

// ✅ Mapeo estático de certificados
const certImages = {
  "Chatgpt.jpg": require("../assets/certificados/Chatgpt.jpg"),
  "Copilot.jpg": require("../assets/certificados/Copilot.jpg"),
  "Excel.jpg": require("../assets/certificados/Excel.jpg"),
  "Gemini.jpg": require("../assets/certificados/Gemini.jpg"),
  "IA.jpg": require("../assets/certificados/IA.jpg"),
  "Platzi.jpg": require("../assets/certificados/Platzi.jpg"),
};

export default function Home() {
  const nav = useNavigation();
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(20)).current;

  // ✅ Estado para manejar el modal de imagen
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slide, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.screen}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Hero */}
        <Animated.View
          style={[
            styles.hero,
            { opacity: fade, transform: [{ translateY: slide }] },
          ]}
        >
          <View style={styles.heroLeft}>
            <HackerText
              text="Ingeniero en Sistemas Computacionales"
              speed={18}
              style={styles.heroTitle}
            />
            <Text style={styles.heroSubtitle}>
              Ingeniero full-stack especializado en dar vida a interfaces de usuario (UI/UX) con React Native. Me enfoco en construir aplicaciones móviles de alto rendimiento e integrar soluciones de Inteligencia Artificial (IA) y machine learning para automatizar procesos y llevar la tecnología al siguiente nivel. Me apasiona la innovación continua y la creación de experiencias digitales intuitivas, siempre buscando la forma más eficiente y vanguardista de ejecutar cada proyecto.
            </Text>
            <View style={styles.ctaRow}>
              <TouchableOpacity
                style={styles.ctaPrimary}
                onPress={() => nav.navigate("Proyectos")}
              >
                <Text style={styles.ctaText}>Ver Proyectos</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.heroRight}>
            <Image
              source={require("../assets/imagenes/GUS.jpg")}
              style={styles.avatar}
              resizeMode="contain"
            />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                Ing. Gustavo Medina Munguía
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Tecnologías */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tecnologías</Text>
          <View style={styles.techGrid}>
            {[
              "Python",
              "JavaScript",
              "Java",
              "PHP",
              "C#",
              "C++",
              "Bootstrap",
              "Unity",
              "ReactJS",
              "React Native",
              "Webstack",
              "APIs",
              "Node.js",
              "Canvas",
              "Photoshop",
              "MySQL",
              "Workbench",
              "npm",
              "MongoDB",
              "JSON",
              "Xampp",
              "GitHub",
              "StarUML",
              "Cisco Packet Tracer",
            ].map((t) => (
              <View key={t} style={styles.techItem}>
                <Text style={styles.techText}>{t}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Certificados */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Certificados</Text>
          <View style={styles.cardRow}>
            {[
              { file: "Chatgpt.jpg", label: "ChatGPT" },
              { file: "Copilot.jpg", label: "GitHub Copilot" },
              { file: "Excel.jpg", label: "Microsoft Excel" },
              { file: "Gemini.jpg", label: "Google Gemini" },
              { file: "IA.jpg", label: "Inteligencia Artificial" },
              { file: "Platzi.jpg", label: "Platzi" },
            ].map((cert, idx) => (
              <View key={idx} style={styles.card}>
                {/* ✅ Al hacer click se abre el modal */}
                <TouchableOpacity
                  onPress={() => setSelectedImage(certImages[cert.file])}
                >
                  <Image
                    source={certImages[cert.file]}
                    style={styles.cardImg}
                  />
                </TouchableOpacity>
                <Text style={styles.cardText}>{cert.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* ✅ Modal para mostrar imagen seleccionada */}
      <Modal visible={!!selectedImage} transparent={true} animationType="fade">
        <View style={styles.modalContainer}>
          <Image
            source={selectedImage}
            style={styles.modalImage}
            resizeMode="contain"
          />
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedImage(null)}
          >
            <Text style={styles.closeText}>Cerrar</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      <Footer />
    </View>
  );
}
const PAD = width >= 768 ? 32 : 16;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0a0a12",
  },
  content: {
    paddingHorizontal: PAD,
    paddingVertical: PAD,
  },
  hero: {
    flexDirection: width >= 768 ? "row" : "column",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#121226",
    borderColor: "#2a2357",
    borderWidth: 1,
    marginBottom: 24,
  },
  heroLeft: {
    flex: 1,
    paddingRight: width >= 768 ? 16 : 0,
  },
  heroRight: {
    width: width >= 768 ? "35%" : "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  heroTitle: {
    fontSize: width >= 768 ? 28 : 22,
    fontWeight: "800",
    color: "#cfcfff",
    marginBottom: 8,
  },
  heroSubtitle: {
    color: "#b3adff",
    fontSize: width >= 768 ? 16 : 14,
    lineHeight: 22,
    marginBottom: 16,
  },
  ctaRow: {
    flexDirection: "row",
    gap: 12,
  },
  ctaPrimary: {
    backgroundColor: "#6a4cff",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  ctaSecondary: {
    backgroundColor: "#2e2259",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderColor: "#6a4cff",
    borderWidth: 1,
  },
  ctaText: {
    color: "#ffffff",
    fontWeight: "700",
  },
  avatar: {
    width: width >= 768 ? 220 : 160,
    height: width >= 768 ? 220 : 160,
  },
  badge: {
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#211846",
    borderColor: "#6a4cff",
    borderWidth: 1,
  },
  badgeText: {
    color: "#cfcfff",
    fontSize: 12,
    fontWeight: "700",
  },
  section: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#121226",
    borderColor: "#2a2357",
    borderWidth: 1,
    marginBottom: 24,
  },
  sectionTitle: {
    color: "#cfcfff",
    fontSize: width >= 768 ? 20 : 18,
    fontWeight: "800",
    marginBottom: 12,
  },
  techGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  techItem: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#1a1533",
    borderColor: "#3a2d6e",
    borderWidth: 1,
  },
  techText: {
    color: "#bcbcff",
    fontWeight: "700",
    fontSize: 12,
  },
  cardRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  card: {
    width: width >= 768 ? "31%" : "100%",
    backgroundColor: "#1a1533",
    borderColor: "#3a2d6e",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  cardImg: {
    width: "100%",
    height: 140,
    borderRadius: 8,
    marginBottom: 8,
  },
  cardText: {
    color: "#cfcfff",
    fontWeight: "700",
  },

  // ✅ Estilos para el modal de imagen
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalImage: {
    width: "100%",
    height: "80%",
    borderRadius: 12,
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: "#6a4cff",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  closeText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
