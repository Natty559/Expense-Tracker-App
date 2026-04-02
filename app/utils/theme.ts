import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveTheme = async (mode: 'light' | 'dark') => {
  await AsyncStorage.setItem('theme', mode);
};

export const getTheme = async () => {
  const theme = await AsyncStorage.getItem('theme');
  return theme || 'light';
};