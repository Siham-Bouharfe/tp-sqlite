import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { initDB, getNotes, addNote, deleteNote } from './database';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    const loadData = async () => {
      await initDB();
      const data = await getNotes();
      setNotes(data);
    };
    loadData();
  }, []);

  const handleAdd = async () => {
    if (text.length > 0) {
      await addNote(text);
      const data = await getNotes();
      setNotes(data);
      setText('');
    }
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    const data = await getNotes();
    setNotes(data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes notes</Text>

      <TextInput
        placeholder="Nouvelle note"
        value={text}
        onChangeText={setText}
        style={styles.input}
      />

      <Button title="Ajouter" onPress={handleAdd} />

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text
            style={styles.note}
            onPress={() => handleDelete(item.id)}
          >
            {item.text}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: '#F5F5F5'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 8,
    marginBottom: 10,
    backgroundColor: '#FFFFFF'
  },
  note: {
    fontSize: 18,
    padding: 8,
    marginVertical: 5,
    backgroundColor: '#E0E0E0'
  }
});
