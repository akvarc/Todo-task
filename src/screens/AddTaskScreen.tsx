import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { Task } from '../types/Task';
import { loadTasks, saveTasks } from '../utils/storage';
import { useAuth } from "../Context/AuthContext";

export default function AddTaskScreen({ navigation }: any) {
  const [title, setTitle] = useState(''); // Task title input
  const [description, setDescription] = useState(''); // Task description input
  const { user } = useAuth(); // Get the logged-in user

  // Function to add a new task
  const addTask = async () => {
    if (!user) return; // If no user is logged in, do nothing

    // Load existing tasks for this user
    const tasks = await loadTasks(user.email);

    // Create a new task object
    const newTask: Task = {
      id: Date.now().toString(), // Unique ID based on timestamp
      title,
      description,
      dateTime: new Date().toISOString(), // Creation time
      deadline: new Date().toISOString(), // Default deadline as now (can be extended later)
      priority: 'Medium', // Default priority
      completed: false,
    };

    // Save updated task list to AsyncStorage
    await saveTasks([...tasks, newTask], user.email);

    // Clear input fields after saving
    setTitle('');
    setDescription('');

    navigation.goBack(); // Go back to TaskListScreen, which reloads tasks on focus
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Title"
        placeholderTextColor="#aaa"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        placeholderTextColor="#aaa"
        value={description}
        onChangeText={setDescription}
      />
      <View style={styles.buttonContainer}>
        <Button title="Save Task" onPress={addTask} color="#1e90ff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:'#111', padding:20 },
  input:{
    backgroundColor:'#222',
    color:'#fff',
    padding:12,
    borderRadius:10,
    marginBottom:12
  },
  buttonContainer:{ marginTop:10 }
});
