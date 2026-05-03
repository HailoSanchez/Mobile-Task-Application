import { router } from "expo-router";
import { addTask } from '@/lib/database';
import React, { useState } from 'react';
import { StyleSheet, Text, View, Alert, TextInput, Pressable } from 'react-native';

const statusOptions = ["pending", "ongoing", "finished"];

export default function AddTaskScreen() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setStatus("");
    };

    const handleSave = () => {
        try {
            if (!title.trim()) {
                throw new Error("Task title is required");
            }

            addTask(title.trim(), description.trim(), status || "pending");

            Alert.alert("Success!", `Task "${title}" has been added`);

            resetForm();           // Reset form after successful save
            router.back();         // Go back to tasks screen
        } catch (error: any) {
            Alert.alert("Error", error.message || "Something went wrong");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>New Task</Text>

            <TextInput
                style={styles.input}
                placeholder="Task Title"
                value={title}
                onChangeText={setTitle}
                placeholderTextColor="#94A3B8"
            />

            <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Description (optional)"
                value={description}
                onChangeText={setDescription}
                multiline
                placeholderTextColor="#94A3B8"
            />

            <Text style={styles.label}>Status</Text>
            <View style={styles.statusContainer}>
                {statusOptions.map((option) => (
                    <Pressable
                        key={option}
                        style={[
                            styles.statusButton,
                            status === option && styles.statusButtonActive,
                        ]}
                        onPress={() => setStatus(option)}
                    >
                        <Text
                            style={[
                                styles.statusButtonText,
                                status === option && styles.statusButtonTextActive,
                            ]}
                        >
                            {option.charAt(0).toUpperCase() + option.slice(1)}
                        </Text>
                    </Pressable>
                ))}
            </View>

            <Pressable style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save Task</Text>
            </Pressable>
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
        marginBottom: 24,
    },
    input: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#E2E8F0",
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        marginBottom: 20,
    },
    textArea: {
        minHeight: 120,
        textAlignVertical: "top",
    },
    label: {
        fontSize: 17,
        fontWeight: "600",
        color: "#1E2937",
        marginBottom: 12,
    },
    statusContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
        marginBottom: 32,
    },
    statusButton: {
        paddingVertical: 12,
        paddingHorizontal: 22,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: "#E2E8F0",
        backgroundColor: "#fff",
    },
    statusButtonActive: {
        backgroundColor: "#1E2937",
        borderColor: "#1E2937",
    },
    statusButtonText: {
        fontWeight: "600",
        color: "#64748B",
    },
    statusButtonTextActive: {
        color: "#fff",
    },
    saveButton: {
        backgroundColor: "#2563EB",
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: "center",
        marginTop: "auto",
        marginBottom: 20,
        shadowColor: "#2563EB",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    saveButtonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
});