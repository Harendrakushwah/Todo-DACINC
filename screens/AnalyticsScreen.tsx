import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Dimensions,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  Pressable,
} from "react-native";
import { PieChart, BarChart } from "react-native-chart-kit";
import { useNavigation } from "@react-navigation/native";

const screenWidth = Dimensions.get("window").width;

export default function AnalyticsScreen() {
  const [todos, setTodos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  
  console.log("Todos -=-=-=-", todos);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => {
        setTodos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // Pie chart: completed vs pending
  const completed = todos.filter((t) => t.completed).length;
  const pending = todos.length - completed;

  const pieData = [
    {
      name: "Completed",
      count: completed,
      color: "#22c55e",
      legendFontColor: "#22c55e",
      legendFontSize: 14,
    },
    {
      name: "Pending",
      count: pending,
      color: "#ef4444",
      legendFontColor: "#ef4444",
      legendFontSize: 14,
    },
  ];

  // Bar chart: todos per user (Fixed configuration)
  const todosPerUser: Record<number, number> = {};
  todos.forEach((t) => {
    todosPerUser[t.userId] = (todosPerUser[t.userId] || 0) + 1;
  });

  const barData = {
    labels: Object.keys(todosPerUser).map((id) => `U${id}`),
    datasets: [
      {
        data: Object.values(todosPerUser),
        color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`, // Blue color for bars
        strokeWidth: 2, // Optional: adds stroke to bars
      },
    ],
  };

  const chartConfig = {
    backgroundColor: "#1e293b",
    backgroundGradientFrom: "#1e293b",
    backgroundGradientTo: "#334155",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    style: { 
      borderRadius: 16,
    },
    propsForDots: { 
      r: "6", 
      strokeWidth: "2", 
      stroke: "#fff" 
    },
    barPercentage: 0.5, // Makes bars slightly thicker
    fillShadowGradient: '#3b82f6',
    fillShadowGradientOpacity: 1
  };

  console.log("Bar data:", barData);
  console.log("Todos per user:", todosPerUser);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Back Button */}
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Text style={styles.backText}>←</Text>
        </Pressable>

        <Text style={styles.title}>📊 Todo Analytics</Text>

        {/* Pie Chart */}
        <Text style={styles.chartTitle}>Todos Status</Text>
        <PieChart
          data={pieData}
          width={screenWidth - 30}
          height={220}
          chartConfig={chartConfig}
          accessor={"count"}
          backgroundColor={"transparent"}
          paddingLeft={"16"}
          absolute
        />

        {/* Bar Chart */}
        <Text style={styles.chartTitle}>Todos Per User</Text>
        <BarChart
          data={barData}
          width={screenWidth - 30}
          height={280}
          chartConfig={chartConfig}
          verticalLabelRotation={0}
          fromZero={true}
          showBarTops={false}
          showValuesOnTopOfBars={true}
          style={styles.barChart}
          yAxisInterval={1}
        />
        
        {/* Debug info (remove in production) */}
        <Text style={styles.debugText}>
          Total todos: {todos.length}, Users: {Object.keys(todosPerUser).length}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0b1220" },
  container: { padding: 16, alignItems: "center" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#e5e7eb",
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#cbd5e1",
    marginTop: 16,
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  barChart: { 
    marginVertical: 12, 
    borderRadius: 12 
  },
  backBtn: {
    alignSelf: "flex-start",
    marginBottom: 10,
    padding: 8,
    backgroundColor: "#1f2937",
    borderRadius: 8,
  },
  backText: { 
    color: "#3b82f6", 
    fontWeight: "600", 
    fontSize: 16 
  },
  debugText: {
    color: "#9ca3af",
    fontSize: 12,
    marginTop: 10,
    textAlign: "center",
  },
});