import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, StatusBar, Image } from 'react-native';
import { getNotes, saveNotes } from '../utils/storage';
import NoteItem from '../components/NoteItem';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const HomeScreen = ({ navigation }) => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      const storedNotes = await getNotes(); 
      setNotes(storedNotes);
      console.log('Notes from storage:', storedNotes);
    });
    return unsubscribe;
  }, [navigation]);

  const handleDelete = async (id) => {
    const updatedNotes = notes.filter(note => note.id !== id);
    setNotes(updatedNotes);
    await saveNotes(updatedNotes);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.noteCard}
      onPress={() => navigation.navigate('AddNote', { note: item })}
    >
      <View style={styles.noteHeader}>
        <Text style={styles.noteTitle} numberOfLines={1}>
          {item.title || 'Untitled'}
        </Text>
        <TouchableOpacity onPress={() => handleDelete(item.id)}>
          <Image
        source={require('../assets/icon/delete.png')}
        style={styles.deleteicon}
       />
        </TouchableOpacity>
      </View>
      <Text style={styles.noteBody} numberOfLines={2}>
        {item.desc || 'No content available'}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Notes</Text>

      {notes.length === 0 ? (
        <Text style={styles.empty}>No notes yet — create one!</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddNote')}
      >
       <Image
        source={require('../assets/icon/add.png')}
        style={styles.addicon}
       />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#203a43', padding: 16 },
header: { 
  fontSize: 28, 
  fontWeight: 'bold', 
  color: '#E0E0E0', 
  marginBottom: 15, 
  textAlign: 'center',
},
empty: { 
  textAlign: 'center', 
  marginTop: 40, 
  fontSize: 16, 
  color: '#9E9E9E',
},
noteCard: {
  backgroundColor: '#1E1E1E',
  borderRadius: 12,
  padding: 15,
  marginBottom: 12,
  shadowColor: '#000',
  shadowOpacity: 0.5,
  shadowRadius: 8,
  elevation: 5,
},
noteTitle: { 
  fontSize: 18, 
  fontWeight: '600', 
  color: '#FFFFFF', 
  flex: 1, 
  marginRight: 10,
},
noteBody: { 
  fontSize: 15, 
  color: '#B0B0B0', 
  lineHeight: 20,
},
fab: {
  position: 'absolute',
  bottom: 25,
  right: 25,
  backgroundColor: '#ffffff',
  width: 45,
  height: 45,
  borderRadius: 30,
  justifyContent: 'center',
  alignItems: 'center',
  elevation: 6,
},
addicon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
},
deleteicon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
},

});

export default HomeScreen;