import React, { useState } from 'react';
import { View, FlatList, Button, StyleSheet } from 'react-native';
import { Task } from '../types/Task';
import { loadTasks, saveTasks } from '../utils/storage';
import TaskItem from '../components/TaskItem';
import { useAuth } from "../Context/AuthContext";
import { useFocusEffect } from '@react-navigation/native';

export default function TaskListScreen({ navigation }: any) {
  const [tasks, setTasks] = useState<Task[]>([]); // Local state to store user's tasks
  const { logout, user } = useAuth(); // Access user info and auth functions

  // Reload tasks whenever the screen is focused
  useFocusEffect(
    React.useCallback(() => {
      if (!user) return; // If no user is logged in, do nothing
      loadTasks(user.email).then(setTasks); // Load tasks from AsyncStorage for the logged-in user
    }, [user])
  );

  // Update tasks state and save to AsyncStorage for current user
  const updateTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    if (user) saveTasks(newTasks, user.email);
  };

  // Logout function
  const handleLogout = () => {
    logout(); // No navigation needed, AppNavigator will handle stack change
  };

  return (
    <View style={styles.container}>
      {/* Top row buttons */}
      <View style={styles.topRow}>
        <Button
          title="Add Task"
          onPress={() => navigation.navigate('AddTask')}
          color="#1e90ff"
        />
        <Button title="Logout" onPress={handleLogout} color="#555" />
      </View>

      {/* Task list */}
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={() =>
              updateTasks(
                tasks.map(t =>
                  t.id === item.id ? { ...t, completed: !t.completed } : t
                )
              )
            }
            onDelete={() =>
              updateTasks(tasks.filter(t => t.id !== item.id))
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#111', padding:16 },
  topRow: { flexDirection:'row', justifyContent:'space-between', marginBottom:12 }
});
