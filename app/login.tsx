import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = () => {
    login();
    router.replace('/(tabs)/home');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 28, textAlign: 'center', marginBottom: 20 }}>
        Login
      </Text>

      <TextInput
        placeholder="Email"
        style={{ borderWidth: 1, padding: 12, marginBottom: 12 }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={{ borderWidth: 1, padding: 12, marginBottom: 20 }}
      />

      <TouchableOpacity
        onPress={handleLogin}
        style={{ backgroundColor: '#000', padding: 14 }}
      >
        <Text style={{ color: '#fff', textAlign: 'center' }}>
          Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}

