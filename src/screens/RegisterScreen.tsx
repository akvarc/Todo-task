import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet } from "react-native";
import { useAuth } from "../Context/AuthContext";

export default function RegisterScreen({ navigation }: any) {
  const { register } = useAuth(); // Access register function
  const [email, setEmail] = useState(""); // Store user input email
  const [password, setPassword] = useState(""); // Store user input password
  const [error, setError] = useState(""); // Error state

  // Handle register button press
  const handleRegister = async () => {
    try {
      setError(""); // Clear previous error
      await register(email.trim(), password); // Register user
      // Navigation handled automatically by AppNavigator
    } catch (e: any) {
      setError(e.message); // Show error if registration fails
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Register</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#aaa"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#aaa"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Display error if any */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.buttonContainer}>
        <Button title="Register" onPress={handleRegister} color="#1e90ff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", padding: 20, justifyContent: "center" },
  heading: { color: "#fff", fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: {
    backgroundColor: "#222",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  error: { color: "red", marginBottom: 12, textAlign: "center" },
  buttonContainer: { marginBottom: 10 },
});
