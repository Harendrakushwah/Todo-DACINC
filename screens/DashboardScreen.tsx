import React from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Pressable,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useWindowDimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";

type Props = {
  setUserToken: (t: string | null) => void;
};

export default function DashboardScreen({ setUserToken }: Props) {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  React.useEffect(() => {
    StatusBar.setBarStyle("light-content");
    if (Platform.OS === "android") StatusBar.setBackgroundColor("#0b1220");
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userToken");
    setUserToken(null);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={[styles.brand, isTablet && { fontSize: 22 }]}>Todo app</Text>
        <Pressable onPress={handleLogout} style={({ pressed }) => [styles.logoutBtn, pressed && { opacity: 0.9 }]}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </View>

      <View style={styles.bodyWrap}>
        <View style={[styles.card, isTablet && styles.cardTablet]}>
          <Text style={[styles.title, isTablet && { fontSize: 24 }]}>Welcome 🎉</Text>
          <Text style={styles.subtitle}>You’re signed in. This route is protected by token.</Text>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>New Tasks</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Messages</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>98%</Text>
              <Text style={styles.statLabel}>Uptime</Text>
            </View>
          </View>
        </View>
      <Pressable onPress={() => navigation.navigate("Analytics")} style={{ alignSelf: 'center', marginTop: 20 }}>
        <Text style={{ color: "#3b82f6", fontSize: 16, fontWeight: "600" }}>
          📊 View Todo Analytics
        </Text>
      </Pressable>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0b1220" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1f2937",
  },
  brand: { color: "#93c5fd", fontWeight: "700", fontSize: 18, letterSpacing: 0.5 },

  logoutBtn: {
    backgroundColor: "#ef4444",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  logoutText: { color: "white", fontWeight: "700" },

  bodyWrap: { flex: 1, padding: 20 },
  card: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1f2937",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  cardTablet: { padding: 28, borderRadius: 24 },

  title: { color: "#e5e7eb", fontSize: 20, fontWeight: "700", marginBottom: 6 },
  subtitle: { color: "#9ca3af", marginBottom: 20 },

  statsRow: {
    flexDirection: "row",
    gap: 12 as any, // RN supports gap in newer versions; 'as any' avoids TS complaint
    justifyContent: "space-between",
  },
  statBox: {
    flex: 1,
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  statNumber: { color: "#e5e7eb", fontSize: 24, fontWeight: "800" },
  statLabel: { color: "#94a3b8", marginTop: 4 },
});
