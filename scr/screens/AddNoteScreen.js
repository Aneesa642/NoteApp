import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { getNotes, saveNotes } from '../utils/storage';

const AddNoteScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const handleSave = async () => {
    if (!title.trim()) return;
    const existingNotes = await getNotes();
    const newNote = {
      id: Date.now(),
      title,
      desc,
    };
    const updatedNotes = [newNote, ...existingNotes];
    await saveNotes(updatedNotes);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Description"
        value={desc}
        onChangeText={setDesc}
        multiline
        style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
      />
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Note</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#203a43' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 12,
    padding: 10,
    fontSize: 16,
    color: '#ffffff'
  },
  button: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

export default AddNoteScreen;
