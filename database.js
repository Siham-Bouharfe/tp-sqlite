import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('notes.db');

// Création de la table
export const initDB = async () => {
  await db.execAsync(
    'CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT);'
  );
};

// Lire les notes
export const getNotes = async () => {
  return await db.getAllAsync('SELECT * FROM notes;');
};

// Ajouter une note
export const addNote = async (text) => {
  await db.runAsync('INSERT INTO notes (text) VALUES (?);', [text]);
};

// Supprimer une note
export const deleteNote = async (id) => {
  await db.runAsync('DELETE FROM notes WHERE id = ?;', [id]);
};
