import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Linking, Animated, TouchableOpacity, Dimensions } from "react-native";
import { FontAwesome, MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function Footer() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true })
    ]).start();
  }, [fadeAnim, scaleAnim]);

  // Se mantiene el tamaño del icono aumentado para llenar el espacio
  const iconSize = width >= 768 ? 42 : 28;

  const cards = [
    {
      icon: <FontAwesome name="facebook-square" size={iconSize} color="#cfcfff" />,
      link: "https://www.facebook.com/TAVOOW"
    },
    {
      icon: <FontAwesome name="instagram" size={iconSize} color="#cfcfff" />,
      link: "https://www.instagram.com/gusgusmedina/"
    },
    {
      icon: <MaterialCommunityIcons name="gmail" size={iconSize} color="#cfcfff" />,
      link: "mailto:tavojiba55@gmail.com"
    },
    {
      icon: <FontAwesome name="github" size={iconSize} color="#cfcfff" />,
      link: "https://github.com/GustavoMeMu"
    },
    {
      icon: <FontAwesome name="phone" size={iconSize} color="#cfcfff" />,
      link: "tel:+525529401267"
    }
  ];

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeWrapper}>
      <View style={styles.contentWrapper}>
        <Text style={styles.text}>© {new Date().getFullYear()} Gustavo — Portafolio</Text>
        <Animated.View style={[styles.cards, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
          {cards.map((c, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.card}
              onPress={() => Linking.openURL(c.link)}
              activeOpacity={0.7}
            >
              {c.icon}
            </TouchableOpacity>
          ))}
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

// 🟢 CAMBIO CLAVE: Ajustamos los tamaños de las tarjetas para escritorio.
// Antes: CARD_WIDTH = width >= 1024 ? 140 : width >= 768 ? 110 : 70;
// Ahora: Los tamaños son más pequeños en desktop/wide (90px/75px)
const CARD_WIDTH = width >= 1024 ? 90 : width >= 768 ? 75 : 70; 

const styles = StyleSheet.create({
  safeWrapper: {
    backgroundColor: "#0f0b1e",
    borderTopWidth: 1,
    borderTopColor: "#6a4cff",
    width: "100%",
  },
  contentWrapper: {
    width: "100%",
    paddingVertical: width >= 768 ? 30 : 14,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#9e98ff",
    fontSize: width >= 768 ? 14 : 10,
    marginBottom: 10,
    textAlign: "center"
  },
  cards: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: width >= 768 ? 20 : 8
  },
  card: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#121226",
    borderColor: "#2a2357",
    borderWidth: 1,
    borderRadius: 10,
    // Ajustamos el padding para mantener un buen margen con los nuevos tamaños de tarjeta
    padding: width >= 768 ? 8 : 10, 
    width: CARD_WIDTH,
    height: CARD_WIDTH,
    marginBottom: 8
  },
});