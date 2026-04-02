import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getGreeting } from '../utils/greeting';
import { useRouter } from 'expo-router';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [expenses, setExpenses] = useState<any[]>([]);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loadData = async () => {
      const userData = await AsyncStorage.getItem('user');
      if (userData) setUser(JSON.parse(userData));

      const expenseData = await AsyncStorage.getItem('expenses');
      if (expenseData) setExpenses(JSON.parse(expenseData));
    };

    loadData();

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>

      {user && (
        <Text style={styles.greeting}>
          {getGreeting(user.name)}
        </Text>
      )}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Profile</Text>
        <Text style={styles.cardText}>{user?.name}</Text>
        <Text style={styles.cardSub}>{user?.email}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Spending</Text>
        <Text style={styles.amount}>GHS {total}</Text>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push('/(tabs)/home')}
        >
          <Text style={styles.actionText}>+ Add Expense</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push('/(tabs)/analytics')}
        >
          <Text style={styles.actionText}>View Analytics</Text>
        </TouchableOpacity>
      </View>

    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f4f6fa' },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#007acc', marginBottom: 20 },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },

  cardTitle: { fontSize: 16, color: '#555', marginBottom: 5 },
  cardText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  cardSub: { fontSize: 14, color: '#777' },
  amount: { fontSize: 22, fontWeight: 'bold', color: '#007acc' },

  row: { flexDirection: 'row', justifyContent: 'space-between' },

  actionCard: {
    flex: 1,
    backgroundColor: '#007acc',
    padding: 15,
    borderRadius: 12,
    marginRight: 10,
    alignItems: 'center',
  },

  actionText: { color: '#fff', fontWeight: 'bold' },
});