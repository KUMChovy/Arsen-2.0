import { StatusBar } from "expo-status-bar";
import { add } from "@arsen/core";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>Arsen 2.0</Text>
      <Text>Proyecto base listo.</Text>
      <Text>Paquete compartido: {add(2, 3)}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
});
