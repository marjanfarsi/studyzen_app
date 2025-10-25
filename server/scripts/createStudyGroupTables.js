const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../data/database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err);
    process.exit(1);
  }
  console.log('Connected to database');
});

const createTables = () => {
  db.serialize(() => {
    // Create study_groups table
    db.run(`
      CREATE TABLE IF NOT EXISTS study_groups (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        course TEXT NOT NULL,
        meeting_schedule TEXT,
        topics TEXT,
        active INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) {
        console.error('Error creating study_groups table:', err);
      } else {
        console.log('Created study_groups table');
      }
    });

    // Create study_group_members table
    db.run(`
      CREATE TABLE IF NOT EXISTS study_group_members (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        group_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        role TEXT DEFAULT 'member',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (group_id) REFERENCES study_groups(id)
      )
    `, (err) => {
      if (err) {
        console.error('Error creating study_group_members table:', err);
      } else {
        console.log('Created study_group_members table');
      }
    });
  });

  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database tables created successfully');
    }
  });
};

createTables();