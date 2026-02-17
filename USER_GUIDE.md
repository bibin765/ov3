# O.V. Vijayan Memorial Website — User Guide

## Overview

This is the official website for the **O.V. Vijayan Memorial**, an initiative of the Department of Cultural Affairs, Government of Kerala. The website celebrates the life and legacy of O.V. Vijayan (1930–2005), one of India's most transformative literary voices.

---

## Quick Start

### Starting the Server

```bash
cd /Users/sreerajta/ovvijayan_memorial
npm install    # First time only
npm start
```

### Access URLs

| Page | URL |
|------|-----|
| **Main Website** | http://localhost:3000 |
| **Admin Panel** | http://localhost:3000/admin |

---

## Admin Panel Login

### Default Credentials

| Field | Value |
|-------|-------|
| **Username** | `admin` |
| **Password** | `vijayan@2026` |

> **Security Note**: Change these credentials before deploying to production by setting environment variables `ADMIN_USER` and `ADMIN_PASS`.

---

## Website Features

### Public Pages

#### 1. Home / Hero Section
- Introduction to O.V. Vijayan
- Bilingual quote
- Call-to-action to explore

#### 2. About the Memorial
- Information about the physical memorial at Thasrak
- Features: Njattupura, Theatre, Archive, Cartoon Gallery
- 140 granite sculptures depicting Khasak characters

#### 3. Biography (Life)
- Detailed biography of O.V. Vijayan
- Key facts sidebar (birth, education, family, literary output)

#### 4. Timeline
- Chronological milestones from 1930 to 2005
- Key events in his literary and personal life

#### 5. Literary Works
- All 6 novels with descriptions
- Featured: Khasakkinte Itihasam (The Legends of Khasak)

#### 6. Cartoons Section
- Information about his cartooning career
- Publications he contributed to

#### 7. Awards & Honours
- Complete list of awards including Padma Bhushan (2003)

#### 8. News Section
- Latest updates and announcements
- Managed through admin panel

#### 9. Events Section
- Upcoming programs and events
- Managed through admin panel

#### 10. Photo Gallery
- Images from memorial, archives, and events
- Filter by category: All, Memorial, Archive, Events
- Managed through admin panel

#### 11. Feedback
- Visitor feedback form
- Submissions viewable in admin panel

#### 12. Contact
- Memorial address and visiting hours
- Phone and email
- Contact inquiry form

#### 13. Visit Information
- Address: Thasrak, near Thiruvilwamala, Palakkad District, Kerala 680588
- Hours: Tuesday–Sunday, 10:00 AM – 5:00 PM
- Closed on Mondays and public holidays

### Language Support

The website supports **English** and **Malayalam (മലയാളം)**. Users can switch languages using the dropdown in the navigation bar.

---

## Admin Panel Features

### Dashboard
- Overview statistics:
  - Total News articles
  - Total Events
  - Gallery images
  - Feedback submissions
  - Contact messages

### News Management
- **Add News**: Create news articles with English and Malayalam content
- **View News**: See all published news
- **Delete News**: Remove outdated articles

**Fields:**
- Title (English) — Required
- Title (Malayalam) — Optional
- Content (English) — Required
- Content (Malayalam) — Optional
- Date — Required

### Events Management
- **Add Event**: Create upcoming events
- **View Events**: See all scheduled events
- **Delete Event**: Remove past or cancelled events

**Fields:**
- Title (English) — Required
- Title (Malayalam) — Optional
- Description (English) — Optional
- Description (Malayalam) — Optional
- Date — Required
- Time — Optional (e.g., "10:00 AM")
- Venue (English) — Optional
- Venue (Malayalam) — Optional

### Gallery Management
- **Upload Image**: Add photos to the gallery
- **View Gallery**: See all uploaded images
- **Delete Image**: Remove images

**Fields:**
- Image file — Required (JPG, PNG, GIF, WebP; max 10MB)
- Caption (English) — Optional
- Caption (Malayalam) — Optional
- Category — Select from: General, Memorial, Archive, Events

### Feedback Viewer
- View all visitor feedback submissions
- Shows: Date, Name, Email, Message
- Delete individual feedback entries

### Contact Messages
- View all contact form submissions
- Shows: Date, Name, Email, Subject, Message
- Delete individual messages

### Database Backup
- **Download Backup**: Downloads the entire SQLite database file
- File format: `ovvijayan-memorial-backup-YYYY-MM-DD.db`
- Contains all news, events, gallery records, feedback, and contacts

---

## Database Information

### Database Location
```
/Users/sreerajta/ovvijayan_memorial/data/memorial.db
```

### Tables
| Table | Description |
|-------|-------------|
| `news` | News articles |
| `events` | Events and programs |
| `gallery` | Gallery images |
| `feedback` | Visitor feedback |
| `contacts` | Contact form messages |

### Backup & Restore

**To Backup:**
1. Login to Admin Panel
2. Click "Backup" in sidebar
3. Click "Download Backup"
4. Save the `.db` file securely

**To Restore:**
1. Stop the server (`Ctrl+C`)
2. Replace `data/memorial.db` with your backup file
3. Restart the server (`npm start`)

---

## File Uploads

### Upload Location
```
/Users/sreerajta/ovvijayan_memorial/uploads/
```

### Supported Formats
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)

### File Size Limit
- Maximum: 10 MB per image

---

## Configuration

### Environment Variables

Set these before starting the server for production:

```bash
export PORT=3000
export ADMIN_USER=your_username
export ADMIN_PASS=your_secure_password
export SESSION_SECRET=your_random_secret_key
export NODE_ENV=production
```

Or create a `.env` file (requires dotenv package).

### Default Values

| Variable | Default Value |
|----------|---------------|
| `PORT` | 3000 |
| `ADMIN_USER` | admin |
| `ADMIN_PASS` | vijayan@2026 |
| `SESSION_SECRET` | ovvijayan-memorial-secret-2026 |

---

## Deployment Options

### Option 1: Local/VPS Server

```bash
# Install Node.js 18+
# Clone or copy files to server
cd ovvijayan_memorial
npm install --production
npm start

# For production, use PM2:
npm install -g pm2
pm2 start server.js --name ovvijayan-memorial
pm2 save
pm2 startup
```

### Option 2: Railway

1. Push code to GitHub
2. Connect Railway to your repo
3. Set environment variables in Railway dashboard
4. Deploy automatically

### Option 3: Render

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect to repo
4. Set environment variables
5. Deploy

### Option 4: Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t ovvijayan-memorial .
docker run -p 3000:3000 -v $(pwd)/data:/app/data -v $(pwd)/uploads:/app/uploads ovvijayan-memorial
```

---

## Troubleshooting

### Server won't start
- Check Node.js version: `node -v` (must be 18+)
- Run `npm install` to ensure dependencies are installed
- Check if port 3000 is already in use

### Admin login not working
- Verify username and password
- Clear browser cookies and try again
- Check if environment variables are set correctly

### Images not uploading
- Check file size (max 10MB)
- Verify file format (JPG, PNG, GIF, WebP only)
- Ensure `uploads/` folder exists and is writable

### Database errors
- Ensure `data/` folder exists
- Check file permissions on `data/memorial.db`
- Try deleting the `.db` file to reset (data will be lost)

---

## Technical Details

### Tech Stack
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: SQLite (better-sqlite3)
- **File Uploads**: Multer
- **Sessions**: express-session
- **Frontend**: Vanilla HTML, CSS, JavaScript

### API Endpoints

**Public:**
- `GET /api/news` — Get all news
- `GET /api/events` — Get all events
- `GET /api/gallery` — Get all gallery items
- `POST /api/feedback` — Submit feedback
- `POST /api/contact` — Submit contact message

**Admin (requires authentication):**
- `POST /api/login` — Admin login
- `POST /api/logout` — Admin logout
- `GET /api/auth/check` — Check auth status
- `GET /api/stats` — Dashboard statistics
- `POST /api/news` — Add news
- `DELETE /api/news/:id` — Delete news
- `POST /api/events` — Add event
- `DELETE /api/events/:id` — Delete event
- `POST /api/gallery` — Upload image
- `DELETE /api/gallery/:id` — Delete image
- `GET /api/feedback` — Get all feedback
- `DELETE /api/feedback/:id` — Delete feedback
- `GET /api/contacts` — Get all contacts
- `DELETE /api/contacts/:id` — Delete contact
- `GET /api/backup` — Download database

---

## Support

For technical issues or feature requests, contact the development team.

---

## Credits

- **Memorial**: O.V. Vijayan Smaraka Samiti
- **Government**: Department of Cultural Affairs, Government of Kerala
- **Website**: Built with Node.js, Express, and SQLite

---

*Last updated: February 2026*
