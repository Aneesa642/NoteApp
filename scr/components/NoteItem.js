import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const NoteItem = ({ note, onDelete }) => {
  console.log(note);

  return (
    <TouchableOpacity
      style={styles.note}
      onLongPress={() => onDelete(note.id)}
    >
      <Text style={styles.title}>{note.title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  note: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    marginVertical: 6,
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    color: '#333',
  },
  description: {
    marginTop: 5,
    fontSize: 14,
    color: '#555',
  },
});

export default NoteItem;
