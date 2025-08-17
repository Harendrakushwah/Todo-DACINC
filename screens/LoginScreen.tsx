import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  KeyboardAvoidingView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useWindowDimensions } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { EMAIL, PASSWORD } from "../utils/constants";

type Props = {
  setUserToken: (t: string | null) => void;
};

export default function LoginScreen({ setUserToken }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { width } = useWindowDimensions();

  // simple responsive sizing
  const isTablet = width >= 768;

  useFocusEffect(
    React.useCallback(() => {
      StatusBar.setBarStyle("light-content");
      if (Platform.OS === "android") StatusBar.setBackgroundColor("#0b1220");
    }, [])
  );

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    console.log("Email and password -=-=-", email, password)
    setLoading(true);
    try {
      // const response = await fetch("https://reqres.in/api/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password }),
      // });

      // const data = await response.json();
      // if (response.ok && data?.token) {
      if(email==EMAIL && password==PASSWORD){
        await AsyncStorage.setItem("userToken", "ifjdfjl7894kjbgkb@oisdj#jsg854");
        setUserToken("ifjdfjl7894kjbgkb@oisdj#jsg854");
      }
      else{
        Alert.alert('Incorrect credentials', 'Please enter valid email and password!')
      }
      // } else {
      //   Alert.alert("Login Failed", data?.error || "Something went wrong");
      // }
    } catch (error: any) {
      Alert.alert("Error", error?.message ?? "Network error");
    } finally {
      setLoading(false);
    }
  };

  const canSubmit = email.trim().length > 0 && password.trim().length > 0 && !loading;

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.card, isTablet && styles.cardTablet]}>
            <Text style={[styles.brand, isTablet && { fontSize: 34 }]}>Todo app</Text>
            <Text style={[styles.title, isTablet && { fontSize: 26 }]}>Welcome back</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                placeholder="you@example.com"
                placeholderTextColor="#94a3b8"
                value={email}
                onChangeText={(email)=>setEmail(email)}
                autoCapitalize="none"
                keyboardType="email-address"
                style={styles.input}
                returnKeyType="next"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                placeholder="Your password"
                placeholderTextColor="#94a3b8"
                value={password}
                onChangeText={(pass)=>setPassword(pass)}
                secureTextEntry
                style={styles.input}
                returnKeyType="done"
                onSubmitEditing={canSubmit ? handleLogin : undefined}
              />
            </View>

            <Pressable
              onPress={handleLogin}
              disabled={!canSubmit}
              style={({ pressed }) => [
                styles.button,
                (!canSubmit || pressed) && { opacity: 0.85 },
              ]}
            >
              <Text style={styles.buttonText}>{loading ? "Signing in..." : "Sign in"}</Text>
            </Pressable>

            <Text style={styles.helper}>Test with: eve.holt@reqres.in / cityslicka</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0b1220" },
  scroll: { flexGrow: 1, padding: 20, justifyContent: "center" },

  // Card centers and stays narrow on tablets/landscape
  card: {
    width: "100%",
    maxWidth: 480,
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
  cardTablet: {
    padding: 28,
    borderRadius: 24,
  },

  brand: {
    color: "#93c5fd",
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  title: {
    color: "#e5e7eb",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    color: "#9ca3af",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 16,
  },

  field: { marginBottom: 14 },
  label: { color: "#cbd5e1", marginBottom: 6, fontSize: 14 },
  input: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#334155",
    backgroundColor: "#0f172a",
    color: "#e5e7eb",
    fontSize: 16,
  },

  button: {
    marginTop: 10,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { color: "white", fontWeight: "700", fontSize: 16 },

  helper: {
    textAlign: "center",
    color: "#94a3b8",
    marginTop: 12,
    fontSize: 12,
  },
});
