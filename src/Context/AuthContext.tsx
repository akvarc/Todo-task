import React, { createContext, useState, useContext, ReactNode, useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = { email: string } | null;

type AuthContextType = {
  user: User;
  register: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

// Keys for AsyncStorage
const USERS_KEY = 'USERS'; // Stores all users with their passwords
const CURRENT_USER_KEY = 'CURRENT_USER'; // Stores current logged-in user's email

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>(null);

  // Load current logged-in user on app start
  useEffect(() => {
    AsyncStorage.getItem(CURRENT_USER_KEY).then(email => {
      if (email) setUser({ email });
    });
  }, []);

  // Register a new user
  const register = async (email: string, password: string) => {
    const usersRaw = await AsyncStorage.getItem(USERS_KEY);
    const users: Record<string, string> = usersRaw ? JSON.parse(usersRaw) : {};
    
    if (users[email]) throw new Error("User already exists");

    users[email] = password;
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    await AsyncStorage.setItem(CURRENT_USER_KEY, email);
    setUser({ email });
  };

  // Login existing user
  const login = async (email: string, password: string) => {
    const usersRaw = await AsyncStorage.getItem(USERS_KEY);
    const users: Record<string, string> = usersRaw ? JSON.parse(usersRaw) : {};
    
    if (!users[email] || users[email] !== password) throw new Error("Invalid email or password");

    await AsyncStorage.setItem(CURRENT_USER_KEY, email);
    setUser({ email });
  };

  // Logout current user
  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access auth context
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
