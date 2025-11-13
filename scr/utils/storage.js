import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = 'NOTES_APP_STORAGE_KEY';

export const getNotes = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(NOTES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.log('Error reading notes', e);
    return [];
  }
};

export const saveNotes = async (notes) => {
  try {
    const jsonValue = JSON.stringify(notes);
    await AsyncStorage.setItem(NOTES_KEY, jsonValue);
  } catch (e) {
    console.log('Error saving notes', e);
  }
};
