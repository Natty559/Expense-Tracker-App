import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Categories() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Food' | 'Transport' | 'Bills' | 'Other'>('All');
  const [darkMode, setDarkMode] = useState(false);

  // Dynamic colors
  const backgroundColor = darkMode ? '#121212' : '#fff';
  const textColor = darkMode ? '#fff' : '#333';
  const cardColor = darkMode ? '#1e1e1e' : '#f9f9f9';

  // Load expenses
  useEffect(() => {
    const loadExpenses = async () => {
      try {
        const data = await AsyncStorage.getItem('expenses');
        if (data) setExpenses(JSON.parse(data));
      } catch (error) {
        console.log('Error loading expenses:', error);
      }
    };
    loadExpenses();
  }, []);

  // Filtered expenses by category
  const filteredExpenses =
    selectedCategory === 'All'
      ? expenses
      : expenses.filter((e) => e.category === selectedCategory);

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Dark/Light Mode Toggle */}
      <TouchableOpacity
        style={[styles.modeButton, { backgroundColor: darkMode ? '#007acc' : '#333' }]}
        onPress={() => setDarkMode(!darkMode)}
      >
        <Text style={styles.modeButtonText}>{darkMode ? 'Light Mode' : 'Dark Mode'}</Text>
      </TouchableOpacity>

      <Text style={[styles.title, { color: '#007acc' }]}>Categories</Text>

      {/* Category Buttons */}
      <View style={styles.categoryRow}>
        {['All', 'Food', 'Transport', 'Bills', 'Other'].map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setSelectedCategory(cat as any)}
            style={[styles.categoryButton, { backgroundColor: selectedCategory === cat ? '#007acc' : '#eee' }]}
          >
            <Text style={{ color: selectedCategory === cat ? 'white' : '#333' }}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Expenses List */}
      <FlatList
        data={filteredExpenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.expenseCard, { backgroundColor: cardColor }]}>
            <Text style={[styles.expenseTitle, { color: textColor }]}>{item.title}</Text>
            <Text style={[styles.expenseDetails, { color: darkMode ? '#aaa' : '#666' }]}>
              GHS {item.amount} • {item.date} • {item.category}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },
  title: { fontSize:28, fontWeight:'bold', marginBottom:20 },
  modeButton: { marginBottom:15, padding:10, alignItems:'center', borderRadius:8 },
  modeButtonText: { color:'white', fontWeight:'bold' },
  categoryRow: { flexDirection:'row', marginBottom:10, flexWrap:'wrap' },
  categoryButton: { padding:8, borderRadius:8, marginRight:8, marginBottom:8 },
  expenseCard: { padding:15, borderRadius:10, marginTop:10, shadowColor:'#000', shadowOpacity:0.1, shadowOffset:{width:0,height:2}, shadowRadius:4, elevation:3 },
  expenseTitle: { fontSize:16, fontWeight:'bold' },
  expenseDetails: { fontSize:14 }
});