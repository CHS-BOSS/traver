const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'redtour.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS user_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER UNIQUE NOT NULL,
    points INTEGER DEFAULT 0,
    current_route TEXT,
    selected_character TEXT,
    current_location_index INTEGER DEFAULT 0,
    completed_routes TEXT DEFAULT '[]',
    medals TEXT DEFAULT '[]',
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS routes (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    color TEXT,
    cover_image TEXT,
    total_distance TEXT,
    estimated_time TEXT,
    location_count INTEGER,
    character_count INTEGER,
    difficulty INTEGER,
    description TEXT,
    locations TEXT,
    characters TEXT,
    completed_count INTEGER DEFAULT 0
  );
`);

module.exports = db;
