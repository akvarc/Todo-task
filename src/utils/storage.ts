import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/Task';

// Save tasks for a specific user
export const saveTasks = async (tasks: Task[], userEmail: string) => {
  await AsyncStorage.setItem(`TASKS_${userEmail}`, JSON.stringify(tasks));
};

// Load tasks for a specific user
export const loadTasks = async (userEmail: string): Promise<Task[]> => {
  const data = await AsyncStorage.getItem(`TASKS_${userEmail}`);
  return data ? JSON.parse(data) : [];
};
