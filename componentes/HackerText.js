import React, { useEffect, useRef, useState } from "react";
import { Text, StyleSheet } from "react-native";

/**
 * HackerText: efecto de decodificación estilo hacker.
 * - Compatible con Expo Go (sin dependencias externas).
 * - Duración total fija: 10 segundos (10000 ms).
 */
const CHARS = "█░▒▓01/\\_-=<>";

export default function HackerText({ text, style }) {
  const [out, setOut] = useState("");
  const i = useRef(0);

  useEffect(() => {
    i.current = 0;
    setOut("");

    const totalSteps = text.length;
    const duration = 1100; // duración total en ms (10 segundos)
    const stepTime = Math.floor(duration / totalSteps);

    const iv = setInterval(() => {
      const progress = i.current;
      const target = text.split("");
      const revealed = target.slice(0, progress).join("");
      const scrambled = target
        .slice(progress)
        .map((c, idx) =>
          idx % 2 === 0 ? CHARS[(idx + progress) % CHARS.length] : c
        )
        .join("");

      setOut(revealed + scrambled);
      i.current += 1;

      if (i.current > text.length) {
        setOut(text);
        clearInterval(iv);
      }
    }, stepTime);

    return () => clearInterval(iv);
  }, [text]);

  return <Text style={[styles.text, style]}>{out}</Text>;
}

const styles = StyleSheet.create({
  text: {
    color: "#cfcfff",
    letterSpacing: 0.5,
    fontWeight: "700"
  }
});
