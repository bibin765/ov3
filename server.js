const express = require('express');
const session = require('express-session');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Ensure directories exist
const dirs = ['./data', './uploads'];
dirs.forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Multer config for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, './uploads'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) cb(null, true);
    else cb(new Error('Only images allowed'));
  }
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('./public'));
app.use('/uploads', express.static('./uploads'));
app.use('/admin', express.static('./admin'));

app.use(session({
  secret: process.env.SESSION_SECRET || 'ovvijayan-memorial-secret-2026',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Auth middleware
const requireAuth = (req, res, next) => {
  if (req.session && req.session.isAdmin) return next();
  res.status(401).json({ error: 'Unauthorized' });
};

// ============ PUBLIC API ============

// News
app.get('/api/news', (req, res) => {
  try {
    const news = db.prepare('SELECT * FROM news ORDER BY date DESC, id DESC').all();
    res.json(news);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Events
app.get('/api/events', (req, res) => {
  try {
    const events = db.prepare('SELECT * FROM events ORDER BY date ASC, id DESC').all();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Gallery
app.get('/api/gallery', (req, res) => {
  try {
    const gallery = db.prepare('SELECT * FROM gallery ORDER BY id DESC').all();
    res.json(gallery);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Submit feedback (public)
app.post('/api/feedback', (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ error: 'Name and message are required' });
    }
    const stmt = db.prepare('INSERT INTO feedback (name, email, message, date) VALUES (?, ?, ?, ?)');
    stmt.run(name, email || '', message, new Date().toISOString().split('T')[0]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Contact form (public)
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email and message are required' });
    }
    const stmt = db.prepare('INSERT INTO contacts (name, email, subject, message, date) VALUES (?, ?, ?, ?, ?)');
    stmt.run(name, email, subject || '', message, new Date().toISOString().split('T')[0]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ ADMIN AUTH ============

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  // Default admin credentials - change in production!
  const ADMIN_USER = process.env.ADMIN_USER || 'admin';
  const ADMIN_PASS = process.env.ADMIN_PASS || 'vijayan@2026';

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    req.session.isAdmin = true;
    res.json({ success: true });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.post('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

app.get('/api/auth/check', (req, res) => {
  res.json({ authenticated: !!(req.session && req.session.isAdmin) });
});

// ============ ADMIN API ============

// News CRUD
app.post('/api/news', requireAuth, (req, res) => {
  try {
    const { title, title_ml, content, content_ml, date } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }
    const stmt = db.prepare('INSERT INTO news (title, title_ml, content, content_ml, date) VALUES (?, ?, ?, ?, ?)');
    const result = stmt.run(title, title_ml || '', content, content_ml || '', date || new Date().toISOString().split('T')[0]);
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/news/:id', requireAuth, (req, res) => {
  try {
    const { title, title_ml, content, content_ml, date } = req.body;
    const stmt = db.prepare('UPDATE news SET title=?, title_ml=?, content=?, content_ml=?, date=? WHERE id=?');
    stmt.run(title, title_ml || '', content, content_ml || '', date, req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/news/:id', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM news WHERE id=?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Events CRUD
app.post('/api/events', requireAuth, (req, res) => {
  try {
    const { title, title_ml, description, description_ml, date, time, venue, venue_ml } = req.body;
    if (!title || !date) {
      return res.status(400).json({ error: 'Title and date are required' });
    }
    const stmt = db.prepare('INSERT INTO events (title, title_ml, description, description_ml, date, time, venue, venue_ml) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    const result = stmt.run(title, title_ml || '', description || '', description_ml || '', date, time || '', venue || '', venue_ml || '');
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/events/:id', requireAuth, (req, res) => {
  try {
    const { title, title_ml, description, description_ml, date, time, venue, venue_ml } = req.body;
    const stmt = db.prepare('UPDATE events SET title=?, title_ml=?, description=?, description_ml=?, date=?, time=?, venue=?, venue_ml=? WHERE id=?');
    stmt.run(title, title_ml || '', description || '', description_ml || '', date, time || '', venue || '', venue_ml || '', req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/events/:id', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM events WHERE id=?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Gallery CRUD
app.post('/api/gallery', requireAuth, upload.single('image'), (req, res) => {
  try {
    const { caption, caption_ml, category } = req.body;
    if (!req.file) {
      return res.status(400).json({ error: 'Image is required' });
    }
    const stmt = db.prepare('INSERT INTO gallery (image, caption, caption_ml, category) VALUES (?, ?, ?, ?)');
    const result = stmt.run('/uploads/' + req.file.filename, caption || '', caption_ml || '', category || 'general');
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/gallery/:id', requireAuth, (req, res) => {
  try {
    const item = db.prepare('SELECT image FROM gallery WHERE id=?').get(req.params.id);
    if (item && item.image) {
      const filepath = '.' + item.image;
      if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
    }
    db.prepare('DELETE FROM gallery WHERE id=?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Feedback (admin read/delete)
app.get('/api/feedback', requireAuth, (req, res) => {
  try {
    const feedback = db.prepare('SELECT * FROM feedback ORDER BY id DESC').all();
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/feedback/:id', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM feedback WHERE id=?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Contacts (admin read/delete)
app.get('/api/contacts', requireAuth, (req, res) => {
  try {
    const contacts = db.prepare('SELECT * FROM contacts ORDER BY id DESC').all();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/contacts/:id', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM contacts WHERE id=?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Database backup download
app.get('/api/backup', requireAuth, (req, res) => {
  const dbPath = './data/memorial.db';
  if (fs.existsSync(dbPath)) {
    const date = new Date().toISOString().split('T')[0];
    res.download(dbPath, `ovvijayan-memorial-backup-${date}.db`);
  } else {
    res.status(404).json({ error: 'Database not found' });
  }
});

// Stats for admin dashboard
app.get('/api/stats', requireAuth, (req, res) => {
  try {
    const stats = {
      news: db.prepare('SELECT COUNT(*) as count FROM news').get().count,
      events: db.prepare('SELECT COUNT(*) as count FROM events').get().count,
      gallery: db.prepare('SELECT COUNT(*) as count FROM gallery').get().count,
      feedback: db.prepare('SELECT COUNT(*) as count FROM feedback').get().count,
      contacts: db.prepare('SELECT COUNT(*) as count FROM contacts').get().count
    };
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║          O.V. Vijayan Memorial - Server Running            ║
╠════════════════════════════════════════════════════════════╣
║  Website:     http://localhost:${PORT}                        ║
║  Admin Panel: http://localhost:${PORT}/admin                  ║
╠════════════════════════════════════════════════════════════╣
║  Default Admin Login:                                      ║
║  Username: admin                                           ║
║  Password: vijayan@2026                                    ║
╚════════════════════════════════════════════════════════════╝
  `);
});
