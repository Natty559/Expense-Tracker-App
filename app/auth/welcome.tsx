import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/themeContext';

export default function Welcome() {
  const router = useRouter();
  const { theme } = useTheme();
  const backgroundColor = theme === 'dark' ? '#121212' : '#fff';
  const textColor = theme === 'dark' ? '#fff' : '#333';

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: textColor }}>
        Welcome!
      </Text>
      <TouchableOpacity
        onPress={() => router.push('../(auth)/login')}
        style={{ backgroundColor: '#007acc', padding: 15, borderRadius: 10 }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Go to Login</Text>
      </TouchableOpacity>
    </View>
  );
}