import { SafeAreaView, View, Text, StyleSheet } from "react-native";

export default function Explore() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.label}>Reminder</Text>
        <Text style={styles.title}>Magtipid</Text>
        <View style={styles.line} />
        <Text style={styles.sub}>
          Para may pangbili ng libro.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#9ca3af",
    letterSpacing: 2,
    marginBottom: 16,
  },
  title: {
    fontSize: 52,
    fontWeight: "800",
    color: "#0a0a0a",
    letterSpacing: -2,
    lineHeight: 54,
  },
  line: {
    width: 40,
    height: 2,
    backgroundColor: "#0a0a0a",
    marginTop: 24,
    marginBottom: 20,
  },
  sub: {
    fontSize: 14,
    color: "#9ca3af",
    lineHeight: 22,
    fontWeight: "400",
  },
});