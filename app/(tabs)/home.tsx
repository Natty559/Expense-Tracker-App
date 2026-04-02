import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PieChart } from 'react-native-chart-kit';

export default function Home() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [expenses, setExpenses] = useState<any[]>([]);
  const [filterCategory, setFilterCategory] = useState('All');

  // Load expenses
  useEffect(() => {
    const loadExpenses = async () => {
      const data = await AsyncStorage.getItem('expenses');
      if (data) setExpenses(JSON.parse(data));
    };
    loadExpenses();
  }, []);

  // Save expenses
  useEffect(() => {
    AsyncStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = () => {
    if (!title || !amount) return;
    const newExpense = {
      id: Date.now().toString(),
      title,
      amount,
      category,
      date: new Date().toLocaleDateString(),
    };
    setExpenses([...expenses, newExpense]);
    setTitle('');
    setAmount('');
    setCategory('Food');
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const editExpense = (id: string) => {
    const exp = expenses.find((e) => e.id === id);
    if (!exp) return;
    setTitle(exp.title);
    setAmount(exp.amount);
    setCategory(exp.category);
    deleteExpense(id);
  };

  const totalSpending = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const chartData = () => {
    const dataMap: { [key: string]: number } = {};
    expenses.forEach((e) => {
      if (dataMap[e.category]) dataMap[e.category] += Number(e.amount);
      else dataMap[e.category] = Number(e.amount);
    });
    return Object.keys(dataMap).map((key, index) => ({
      name: key,
      amount: dataMap[key],
      color: ['#007acc', '#ff9933', '#ff4d4d', '#33cc33'][index % 4],
      legendFontColor: '#333',
      legendFontSize: 14,
    }));
  };

  const filteredExpenses =
    filterCategory === 'All'
      ? expenses
      : expenses.filter((e) => e.category === filterCategory);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Expense Tracker</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Expense Title"
          placeholderTextColor="#999"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
        <TextInput
          placeholder="Amount (GHS)"
          placeholderTextColor="#999"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          style={styles.input}
        />
      </View>

      <View style={styles.categoryContainer}>
        {['Food', 'Transport', 'Bills', 'Other'].map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setCategory(cat)}
            style={[
              styles.categoryButton,
              { backgroundColor: category === cat ? '#007acc' : '#eee' },
            ]}
          >
            <Text style={{ color: category === cat ? '#fff' : '#333' }}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.addButton} onPress={addExpense}>
        <Text style={styles.addButtonText}>Add Expense</Text>
      </TouchableOpacity>

      <View style={styles.totalCard}>
        <Text style={styles.totalText}>Total Spending: GHS {totalSpending}</Text>
      </View>

      <View style={styles.filterContainer}>
        {['All', 'Food', 'Transport', 'Bills', 'Other'].map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setFilterCategory(cat)}
            style={[
              styles.filterButton,
              { backgroundColor: filterCategory === cat ? '#007acc' : '#eee' },
            ]}
          >
            <Text style={{ color: filterCategory === cat ? '#fff' : '#333' }}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {expenses.length > 0 && (
        <PieChart
          data={chartData()}
          width={Dimensions.get('window').width - 40}
          height={200}
          chartConfig={{
            backgroundColor: '#f4f6fa',
            backgroundGradientFrom: '#f4f6fa',
            backgroundGradientTo: '#f4f6fa',
            color: (opacity = 1) => `rgba(0, 122, 204, ${opacity})`,
          }}
          accessor="amount"
          backgroundColor="transparent"
          paddingLeft={"15"}
        />
      )}

      <FlatList
        data={filteredExpenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => editExpense(item.id)}
            style={styles.expenseCard}
          >
            <View>
              <Text style={styles.expenseTitle}>{item.title}</Text>
              <Text style={styles.expenseDetails}>
                GHS {item.amount} • {item.date} • {item.category}
              </Text>
            </View>
            <Text
              style={styles.deleteText}
              onPress={() => deleteExpense(item.id)}
            >
              Delete
            </Text>
          </TouchableOpacity>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6fa', padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#007acc' },
  inputContainer: { marginBottom: 10 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  categoryContainer: { flexDirection: 'row', marginBottom: 10 },
  categoryButton: {
    padding: 8,
    borderRadius: 12,
    marginRight: 8,
    minWidth: 70,
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#007acc',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  addButtonText: { color: '#fff', fontWeight: 'bold' },
  totalCard: {
    backgroundColor: '#e6f7ff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },
  totalText: { fontSize: 18, fontWeight: 'bold', color: '#007acc' },
  filterContainer: { flexDirection: 'row', marginBottom: 10, flexWrap: 'wrap' },
  filterButton: {
    padding: 8,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 5,
    minWidth: 60,
    alignItems: 'center',
  },
  expenseCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  expenseTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  expenseDetails: { fontSize: 14, color: '#777', marginTop: 3 },
  deleteText: { color: '#ff4d4d', fontWeight: 'bold', fontSize: 16 },
});