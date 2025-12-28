import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Task } from '../types/Task';

type Props = { task: Task; onDelete: () => void; onToggle: () => void };

export default function TaskItem({ task, onDelete, onToggle }: Props) {
  return (
    <View style={styles.card}>
      {/* Task title with strike-through if completed */}
      <Text style={[styles.title, task.completed && styles.completed]}>
        {task.title} ({task.priority})
      </Text>

      {/* Task description */}
      <Text style={styles.desc}>{task.description}</Text>

      {/* Action buttons */}
      <View style={styles.row}>
        {/* Toggle completion */}
        <Button
          title={task.completed ? 'Undo' : 'Complete'}
          onPress={onToggle}
          color={task.completed ? "#ffa500" : "#1e90ff"} // Orange if completed
        />
        {/* Delete task */}
        <Button title="Delete" onPress={onDelete} color="#ff4500" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#222', padding: 12, borderRadius: 12, marginBottom: 10 },
  title: { color: '#fff', fontSize: 16, marginBottom: 4 },
  completed: { textDecorationLine: 'line-through', opacity: 0.6 },
  desc: { color: '#ccc', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
});
