import { useLocalSearchParams, router } from 'expo-router';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import React from 'react';
import { Ionicons } from "@expo/vector-icons";

export default function TaskDetail() {
  const { id, title, description, status } = useLocalSearchParams<{
    id: string;
    title: string;
    description: string;
    status: string;
  }>();

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "finished": return "#10B981";
      case "ongoing": return "#3B82F6";
      default: return "#F59E0B";
    }
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={26} color="#1E2937" />
      </Pressable>

      <Text style={styles.title}>Task Detail</Text>

      <View style={styles.card}>
        <Text style={styles.label}>ID</Text>
        <Text style={styles.value}>#{id}</Text>

        <Text style={styles.label}>Title</Text>
        <Text style={styles.value}>{title}</Text>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>{description || "No description provided"}</Text>

        <Text style={styles.label}>Status</Text>
        <Text style={[styles.status, { color: getStatusColor(status) }]}>
          {status ? status.charAt(0).toUpperCase() + status.slice(1) : "Pending"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 16,
    padding: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1E2937",
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#64748B",
    marginTop: 16,
    marginBottom: 6,
  },
  value: {
    fontSize: 17,
    color: "#1E2937",
    lineHeight: 24,
  },
  status: {
    fontSize: 17,
    fontWeight: "700",
    marginTop: 4,
  },
});