import { AuthProvider } from './src/Context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import { NavigationContainer } from '@react-navigation/native';

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <AppNavigator/>
      </NavigationContainer>
    </AuthProvider>
  );
}
