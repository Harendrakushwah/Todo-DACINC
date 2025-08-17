import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LoginScreen from "./screens/LoginScreen";
import DashboardScreen from "./screens/DashboardScreen";
import { ActivityIndicator, View } from "react-native";
import AnalyticsScreen from "./screens/AnalyticsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  const [loading, setLoading] = useState(true);
  const [userToken, setUserToken] = useState("dfuhkjsg");

  useEffect(() => {
    const checkToken = async () => {
      // const token = await AsyncStorage.getItem("userToken");
      const token = 'difuhksjd';
      setUserToken(token);
      setLoading(false);
    };
    checkToken();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
      {userToken ? (
        <>
          <Stack.Screen name="Dashboard">
            {props => <DashboardScreen {...props} setUserToken={setUserToken} />}
          </Stack.Screen>
          <Stack.Screen name="Analytics" component={AnalyticsScreen} />
        </>
      ) : (
        <Stack.Screen name="Login">
          {props => <LoginScreen {...props} setUserToken={setUserToken} />}
        </Stack.Screen>
      )}
    </Stack.Navigator>

    </NavigationContainer>
  );
}
