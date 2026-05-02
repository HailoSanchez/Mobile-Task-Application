import { initDatabase } from "@/lib/database";
import { router } from "expo-router";
import { useEffect } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {

  
useEffect (() => {
  try {
    initDatabase();
  } catch (error) {
    Alert.alert("Database Error", "Failed to initialized Database")
  }
}, [])


  return (
    <View style = {styles.container}>
      <Text style = {styles.title}>Mini Task Application</Text>
      <Pressable style = {styles.button} onPress={() => router.push("/tasks")}>
        <Text style = {styles.buttonText}>Open Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    fontSize: 35,
    fontWeight: "700",
    marginBottom: 12,

  },
  button: {
    backgroundColor: "#080505",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
  }
});
