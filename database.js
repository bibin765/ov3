const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(path.join(dataDir, 'memorial.db'));

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    title_ml TEXT DEFAULT '',
    content TEXT NOT NULL,
    content_ml TEXT DEFAULT '',
    date TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    title_ml TEXT DEFAULT '',
    description TEXT DEFAULT '',
    description_ml TEXT DEFAULT '',
    date TEXT NOT NULL,
    time TEXT DEFAULT '',
    venue TEXT DEFAULT '',
    venue_ml TEXT DEFAULT ''
  );

  CREATE TABLE IF NOT EXISTS gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image TEXT NOT NULL,
    caption TEXT DEFAULT '',
    caption_ml TEXT DEFAULT '',
    category TEXT DEFAULT 'general'
  );

  CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT DEFAULT '',
    message TEXT NOT NULL,
    date TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT DEFAULT '',
    message TEXT NOT NULL,
    date TEXT NOT NULL
  );
`);

// Insert sample data if tables are empty
const newsCount = db.prepare('SELECT COUNT(*) as count FROM news').get().count;
if (newsCount === 0) {
  const insertNews = db.prepare('INSERT INTO news (title, title_ml, content, content_ml, date) VALUES (?, ?, ?, ?, ?)');
  insertNews.run(
    'Memorial Renovation Completed',
    'സ്മാരക നവീകരണം പൂർത്തിയായി',
    'The O.V. Vijayan Memorial renovation project has been completed. The memorial now features improved lighting, accessibility ramps, and a new visitor center.',
    'ഒ.വി. വിജയൻ സ്മാരക നവീകരണ പദ്ധതി പൂർത്തിയായി. മെച്ചപ്പെട്ട ലൈറ്റിംഗ്, ആക്സസിബിലിറ്റി റാമ്പുകൾ, പുതിയ സന്ദർശക കേന്ദ്രം എന്നിവ ഇപ്പോൾ സ്മാരകത്തിൽ ഉൾപ്പെടുന്നു.',
    '2026-02-01'
  );
  insertNews.run(
    'New Documentary Released',
    'പുതിയ ഡോക്യുമെന്ററി പുറത്തിറക്കി',
    'A new documentary on O.V. Vijayan\'s life and works has been released and is now being screened at the memorial theatre.',
    'ഒ.വി. വിജയന്റെ ജീവിതത്തെയും സൃഷ്ടികളെയും കുറിച്ചുള്ള പുതിയ ഡോക്യുമെന്ററി പുറത്തിറങ്ങി, സ്മാരക തിയേറ്ററിൽ പ്രദർശിപ്പിക്കുന്നു.',
    '2026-01-15'
  );
}

const eventsCount = db.prepare('SELECT COUNT(*) as count FROM events').get().count;
if (eventsCount === 0) {
  const insertEvent = db.prepare('INSERT INTO events (title, title_ml, description, description_ml, date, time, venue, venue_ml) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
  insertEvent.run(
    'Death Anniversary Commemoration',
    'ചരമവാർഷികാചരണം',
    'Annual commemoration of O.V. Vijayan featuring literary discussions, readings from his works, and cultural programs.',
    'സാഹിത്യ ചർച്ചകൾ, അദ്ദേഹത്തിന്റെ കൃതികളിൽ നിന്നുള്ള വായനകൾ, സാംസ്കാരിക പരിപാടികൾ എന്നിവ ഉൾപ്പെടുന്ന ഒ.വി. വിജയന്റെ വാർഷിക അനുസ്മരണം.',
    '2026-03-30',
    '10:00 AM',
    'Memorial Auditorium, Thasrak',
    'സ്മാരക ഓഡിറ്റോറിയം, തസ്രക്ക്'
  );
  insertEvent.run(
    'Khasak Literary Festival',
    'ഖസാക്ക് സാഹിത്യോത്സവം',
    'Three-day literary festival celebrating Malayalam literature with workshops, panel discussions, and book exhibitions.',
    'വർക്ക്ഷോപ്പുകൾ, പാനൽ ചർച്ചകൾ, പുസ്തക പ്രദർശനങ്ങൾ എന്നിവയോടെ മലയാള സാഹിത്യം ആഘോഷിക്കുന്ന മൂന്ന് ദിവസത്തെ സാഹിത്യോത്സവം.',
    '2026-07-02',
    '9:00 AM',
    'O.V. Vijayan Memorial Complex',
    'ഒ.വി. വിജയൻ സ്മാരക സമുച്ചയം'
  );
}

module.exports = db;
