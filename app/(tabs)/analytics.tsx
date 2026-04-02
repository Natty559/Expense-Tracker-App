import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PieChart } from 'react-native-chart-kit';

export default function Analytics() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  const backgroundColor = darkMode ? '#121212' : '#fff';
  const textColor = darkMode ? '#fff' : '#333';

  // Load expenses from storage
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

  // Prepare PieChart data
  const chartData = () => {
    const dataMap: { [key: string]: number } = {};
    expenses.forEach((e) => {
      dataMap[e.category] = (dataMap[e.category] || 0) + Number(e.amount);
    });
    return Object.keys(dataMap).map((key, index) => ({
      name: key,
      amount: dataMap[key],
      color: ['#007acc', '#ff9933', '#ff4d4d', '#33cc33'][index % 4],
      legendFontColor: darkMode ? '#fff' : '#333',
      legendFontSize: 14,
    }));
  };

  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.title, { color: '#007acc' }]}>Analytics</Text>
      <Text style={[styles.total, { color: '#007acc' }]}>
        Total Spending: GHS {total}
      </Text>

      {expenses.length > 0 ? (
        <PieChart
          data={chartData()}
          width={Dimensions.get('window').width - 40}
          height={220}
          chartConfig={{
            backgroundColor,
            backgroundGradientFrom: backgroundColor,
            backgroundGradientTo: backgroundColor,
            color: (opacity = 1) => `rgba(0, 122, 204, ${opacity})`,
          }}
          accessor="amount"
          backgroundColor="transparent"
          paddingLeft={"15"}
        />
      ) : (
        <Text style={{ color: textColor, marginTop: 20 }}>No expenses yet</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  total: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
});