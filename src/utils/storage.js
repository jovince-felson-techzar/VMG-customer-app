import AsyncStorage from '@react-native-async-storage/async-storage';

export const setItem = async (key, value) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const getItem = async key => {
  const value = await AsyncStorage.getItem(key);
  return value != null ? JSON.parse(value) : null;
};

export const removeItem = async key => {
  await AsyncStorage.removeItem(key);
};

export const clearStorage = async () => {
  await AsyncStorage.clear();
};

export default { setItem, getItem, removeItem, clearStorage };
