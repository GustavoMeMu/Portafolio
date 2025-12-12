import React from "react";
import { View, Text, StyleSheet, ScrollView, Dimensions } from "react-native";
import Header from "../componentes/Header";
import Footer from "../componentes/Footer";
import HackerText from "../componentes/HackerText";

const { width } = Dimensions.get("window");

export default function Acerca() {
  return (
    <View style={styles.screen}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.panel}>
          <HackerText text="Acerca de mí" speed={18} style={styles.title} />
          <Text style={styles.body}>
            Soy Gustavo Medina Munguía, un ingeniero en Sistemas Computacionales, cuya trayectoria se ha construido sobre la base de la constancia, la autodisciplina y una pasión incesante por la ingeniería de software de alto nivel. Mi enfoque profesional es diseñar y desarrollar soluciones tecnológicas que no solo resuelvan problemas inmediatos, sino que establezcan una base sólida para el crecimiento futuro. A lo largo de mi formación, he cultivado una visión integral que fusiona la arquitectura de sistemas, la lógica computacional rigurosa y la creación de experiencias de usuario sobresalientes (UI/UX).
          </Text>

          <Text style={styles.body}>
            Mi base académica es robusta y se ha puesto a prueba en entornos de alta exigencia.
            He trabajado profundamente en áreas clave. 
            Esta dedicación se vio reflejada en mi destacada participación en el concurso Innovatec, donde la aplicación de mi conocimiento técnico y mi pensamiento analítico resultó crucial. Este tipo de experiencia me ha enseñado a abordar desafíos complejos con precisión y a entregar soluciones que resisten el escrutinio técnico.
          </Text>

          <Text style={styles.body}>
            En la era de la transformación digital, la innovación es clave. Por ello, he formalizado mi experticia en la integración de capacidades inteligentes, contando con certificaciones de vanguardia en Inteligencia Artificial (IA) de plataformas como Google Gemini y Microsoft Copilot. Esto no es solo conocimiento teórico; me permite integrar automatización avanzada y modelos de machine learning directamente en los sistemas que construyo, ofreciendo a mis clientes y futuros empleadores una ventaja competitiva inmediata y moderna.
          </Text>

          <Text style={styles.body}>
            Para mis clientes: Su proyecto es más que código; es una inversión. Mi compromiso es asegurar el retorno de esa inversión mediante la construcción de sistemas fiables. Mi filosofía dicta que un sistema debe ser robusto, escalable y, sobre todo, mantenible. Esto se traduce en documentación exhaustiva, la adopción estricta de buenas prácticas y una arquitectura limpia que minimiza el riesgo de fallos a largo plazo y garantiza la longevidad del producto digital. Invertir conmigo es invertir en estabilidad y calidad técnica sin compromisos.
          </Text>
        </View>

        <View style={styles.panel}>
    <Text style={styles.subtitle}>Dominio Técnico: Full-Stack con Visión Integral</Text>
    <Text style={styles.body}>
        Mi rol como desarrollador full-stack me exige un dominio equilibrado de todo el ciclo de vida del desarrollo. En el frontend, soy un especialista en React Native y Expo, creando aplicaciones móviles que ofrecen rendimiento nativo y una interfaz pulcra e intuitiva, optimizada para cualquier dispositivo. Para el backend, utilizo un stack robusto (incluyendo JavaScript/Node.js y Python), con una fuerte experiencia en la manipulación de datos y la gestión de bases de datos relacionales y no relacionales (MySQL, MongoDB, Mongoose).
    </Text>
    
    <Text style={styles.body}>
        He trabajado exitosamente en la integración de frontends móviles con APIs complejas, gestionando protocolos de seguridad como la autenticación y sesiones, validación de datos rigurosa, y el manejo de almacenamiento seguro. Mi enfoque es aplicar principios sólidos de ingeniería: separación de responsabilidades, componentes desacoplados, y estructuras modulares que permiten extender el proyecto sin comprometer su estabilidad.
    </Text>
    
    <Text style={styles.body}>
        Un aspecto distintivo de mi perfil es mi experiencia en la automatización industrial con PLC Siemens LOGO!. Esta habilidad me ha proporcionado una perspectiva invaluable sobre la importancia crítica de la confiabilidad y la ejecución sin margen de error. Entiendo la tecnología desde el control físico de procesos hasta el funcionamiento lógico de una aplicación en la nube. Este contraste de experiencias garantiza que mi enfoque de desarrollo es siempre ordenado, lógico y obsesionado con la prevención de fallos desde la etapa de diseño.
    </Text>
    
    <Text style={styles.body}>
        Para las empresas de tecnología: Busco roles donde mi visión a largo plazo y mi compromiso con la calidad sean valorados. Me caracterizo por anticipar posibles errores en la arquitectura, documentar cada etapa del proceso de manera impecable y construir sistemas que otros equipos puedan adoptar y escalar sin fricción. Si su organización busca un ingeniero que no solo cumpla con los requisitos, sino que eleve el estándar técnico y profesional de sus proyectos, mi enfoque meticuloso y mi dominio técnico están listos para contribuir al éxito de su misión.
    </Text>
</View>
      </ScrollView>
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
    borderWidth: 1,
    marginBottom: 16
  },
  title: {
    fontSize: width >= 768 ? 24 : 20,
    fontWeight: "800",
    color: "#cfcfff",
    marginBottom: 8
  },
  subtitle: {
    color: "#ffffff",
    fontSize: width >= 768 ? 18 : 16,
    fontWeight: "800",
    marginBottom: 6
  },
  body: {
    color: "#b3adff",
    lineHeight: 22,
    marginBottom: 10
  }
});
