import { deleteTask, getTask } from '@/lib/database';
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

export default function TaskScreen() {
  const [tasks, setTasks] = useState<any[]>([]);

  const loadTask = () => {
    try {
      const data = getTask();
      setTasks(data);
    } catch (error) {
      Alert.alert("Load Error", "Failed to Load the Tasks");
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTask();
    }, [])
  );

  const handleDelete = (id: number) => {
    Alert.alert("Delete Task", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          try {
            deleteTask(id);
            loadTask();
          } catch (error) {
            Alert.alert("Delete Error", "Failed to Delete Task");
          }
        },
      },
    ]);
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "finished": return "#10B981";
      case "ongoing": return "#3B82F6";
      default: return "#F59E0B";
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Tasks</Text>

      <Pressable style={styles.addButton} onPress={() => router.push("/add-tasks")}>
        <Text style={styles.addButtonText}>+ New Task</Text>
      </Pressable>

      {tasks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No tasks yet</Text>
          <Text style={styles.emptySubtext}>Create your first task above</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.taskTitle}>{item.title}</Text>
                <Text style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20', color: getStatusColor(item.status) }]}>
                  {item.status}
                </Text>
              </View>

              <Text style={styles.taskDescription} numberOfLines={2}>
                {item.description || "No description provided"}
              </Text>

              <View style={styles.actions}>
                <Pressable
                  style={styles.detailButton}
                  onPress={() =>
                    router.push({
                      pathname: "/task-detail",
                      params: { id: item.id, title: item.title, description: item.description, status: item.status }
                    })}>
                  <Text style={styles.detailButtonText}>View Details</Text>
                </Pressable>

                <Pressable style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1E2937",
    marginBottom: 20,
  },
  addButton: {
    backgroundColor: "#1E2937",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  taskTitle: {
    fontSize: 19,
    fontWeight: "600",
    color: "#1E2937",
    flex: 1,
    marginRight: 12,
  },
  statusBadge: {
    fontSize: 13,
    fontWeight: "600",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: "hidden",
  },
  taskDescription: {
    fontSize: 15,
    color: "#64748B",
    lineHeight: 22,
    marginBottom: 18,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  detailButton: {
    flex: 1,
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  detailButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  deleteButton: {
    backgroundColor: "#EF4444",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#94A3B8",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: "#CBD5E1",
  },
});