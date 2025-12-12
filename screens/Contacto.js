import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Dimensions, Animated, KeyboardAvoidingView, Platform } from "react-native";
import Header from "../componentes/Header";
import Footer from "../componentes/Footer";
import HackerText from "../componentes/HackerText";

const { width } = Dimensions.get("window");

export default function Contacto() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [ok, setOk] = useState(false);
  const fade = useRef(new Animated.Value(0)).current;

  const onSubmit = () => {
    if (!nombre || !email || !mensaje) return;
    setOk(true);
    Animated.timing(fade, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  };

  return (
    <View style={styles.screen}>
      <Header />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.panel}>
            <HackerText text="Contacto" speed={18} style={styles.title} />
            <Text style={styles.body}>¿Te interesa colaborar? Escríbeme y armamos algo sólido.</Text>

            <View style={styles.formRow}>
              <Text style={styles.label}>Nombre</Text>
              <TextInput
                style={styles.input}
                placeholder="Tu nombre"
                placeholderTextColor="#7f75ff"
                value={nombre}
                onChangeText={setNombre}
              />
            </View>
            <View style={styles.formRow}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="tu@correo.com"
                placeholderTextColor="#7f75ff"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>
            <View style={styles.formRow}>
              <Text style={styles.label}>Mensaje</Text>
              <TextInput
                style={[styles.input, styles.inputArea]}
                placeholder="Cuéntame tu idea"
                placeholderTextColor="#7f75ff"
                multiline
                numberOfLines={4}
                value={mensaje}
                onChangeText={setMensaje}
              />
            </View>
            <TouchableOpacity style={styles.btn} onPress={onSubmit}>
              <Text style={styles.btnText}>Enviar</Text>
            </TouchableOpacity>

            {ok && (
              <Animated.View style={[styles.okBox, { opacity: fade }]}>
                <Text style={styles.okText}>Mensaje enviado. ¡Gracias por escribir!</Text>
              </Animated.View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <Footer />
    </View>
  );
}

const PAD = width >= 768 ? 32 : 16;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0a0a12" },
  content: { paddingHorizontal: PAD, paddingVertical: PAD },
  panel: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#121226",
    borderColor: "#2a2357",
    borderWidth: 1
  },
  title: {
    fontSize: width >= 768 ? 24 : 20,
    fontWeight: "800",
    color: "#cfcfff",
    marginBottom: 8
  },
  body: { color: "#b3adff", marginBottom: 12 },
  formRow: { marginBottom: 12 },
  label: { color: "#cfcfff", marginBottom: 6, fontWeight: "700" },
  input: {
    backgroundColor: "#1a1533",
    borderColor: "#3a2d6e",
    borderWidth: 1,
    borderRadius: 10,
    color: "#ffffff",
    paddingHorizontal: 12,
    paddingVertical: 10
  },
  inputArea: { minHeight: 120, textAlignVertical: "top" },
  btn: {
    alignSelf: "flex-start",
    backgroundColor: "#6a4cff",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 6
  },
  btnText: { color: "#fff", fontWeight: "800" },
  okBox: {
    marginTop: 12,
    padding: 12,
    backgroundColor: "#211846",
    borderColor: "#6a4cff",
    borderWidth: 1,
    borderRadius: 10
  },
  okText: { color: "#cfcfff", fontWeight: "700" }
});
