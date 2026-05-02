import {router} from "expo-router";
import { addTask } from '@/lib/database';
import React, { useState } from 'react'
import { StyleSheet, Text, View, Alert, TextInput, Pressable } from 'react-native'


const statusOptions = ["pending", "Ongoin", "Finished"];
export default function addTaskScreen() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");


    const handleSave = async () => {
        try {
            if(!title.trim()){
                throw new Error("Task title is required");
            }
            //call the addTask Function from database file
            addTask(title, description, status);

            Alert.alert("Saved!", `Task "${title}" added Successfully`)
            router.back();
        } catch (error) {
            Alert.alert("Error", error instanceof Error ? error.message: "Something Went Wrong");
        }}

        return (
            <View style = {styles.container}>
            <Text style = {styles.title}>Add Task</Text>

            <TextInput
            style = {[styles.input]}
            placeholder="Enter Task title: "
            value = {title}
            onChangeText={setTitle}
            />

            <TextInput
            style = {[styles.input, styles.textArea]}
            placeholder="Enter Task Description: "
            value = {description}
            onChangeText={setDescription}
            />

            <Text style = {styles.label}>Select Status</Text>
            <View style = {styles.statusContainer}>
                {statusOptions.map((option) =>(
                    <Pressable
                    key = {option}
                    style = {[styles.statusButton, 
                    status === option && styles.statusButtonActive,
                    ]}
                    onPress={() => setStatus(option)}
                    >
                        <Text 
                        style = {[styles.statusButtonText,
                                status === option && styles.statusButtonTextActive,
                            ]}
                            >{option}</Text>

                    </Pressable>
                ))}
            </View>
            <Pressable style = {styles.button} onPress={handleSave}>
                <Text style = {styles.buttontext}> Save Task</Text>
            </Pressable>
            </View>
        )
        }

        const styles = StyleSheet.create({
    container: {
         flex: 1,
         padding: 20,

    },
    title: {
        fontSize: 26,
        fontWeight: "600",
        marginBottom: 16,

    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        marginBottom: 16,
    },
    textArea: {
        minHeight: 100,
        textAlignVertical: "top",
    },
    button: {
        backgroundColor: "#111",
        padding: 14,
        borderRadius: 16,
    },
    buttontext: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "600",
    },
    label:{
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 16,
    },
    statusButton: {
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: 22,
        backgroundColor: "#fff"

    },
    statusButtonActive: {
        backgroundColor: "#000000",
        borderColor: "#111",


    },
    statusContainer: {
        flexDirection: "row",
        gap: 36,
        marginBottom: 20,
        flexWrap: "wrap",


    },
    statusButtonText: {
        color: "#111",
        fontWeight: "600",

    },
    statusButtonTextActive: {
        color: "#fff",

    },

});