# O.V. Vijayan Memorial Website

Official website for the O.V. Vijayan Memorial, Government of Kerala.

## Quick Start

```bash
# Install dependencies
npm install

# Start the server
npm start
```

The server will start at **http://localhost:3000**

## URLs

- **Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

## Default Admin Credentials

- **Username**: `admin`
- **Password**: `vijayan@2026`

> **Important**: Change these credentials in production by setting environment variables.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `ADMIN_USER` | Admin username | admin |
| `ADMIN_PASS` | Admin password | vijayan@2026 |
| `SESSION_SECRET` | Session secret key | (default set) |

## Features

### Public Website
- Bilingual support (English/Malayalam)
- About the Memorial
- O.V. Vijayan Biography & Timeline
- Literary Works
- Photo Gallery
- News & Announcements
- Upcoming Events
- Visitor Feedback Form
- Contact Form
- Mobile-responsive design

### Admin Panel
- Dashboard with statistics
- Manage News articles (bilingual)
- Manage Events (bilingual)
- Manage Photo Gallery
- View Visitor Feedback
- View Contact Messages
- **Database Backup** (download SQLite file)

## Project Structure

```
ovvijayan_memorial/
├── server.js          # Express server
├── database.js        # SQLite database setup
├── package.json       # Dependencies
├── public/
│   └── index.html     # Main website
├── admin/
│   └── index.html     # Admin panel
├── data/
│   └── memorial.db    # SQLite database (auto-created)
└── uploads/           # Gallery images
```

## Deployment

### Option 1: Traditional Hosting

1. Upload all files to your server
2. Install Node.js 18+
3. Run `npm install`
4. Set environment variables
5. Run `npm start` or use PM2: `pm2 start server.js`

### Option 2: Railway/Render/Fly.io

1. Connect your repository
2. Set environment variables in dashboard
3. Deploy (auto-detects Node.js)

### Option 3: Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## Backup & Restore

### Backup
1. Login to Admin Panel
2. Go to "Backup" section
3. Click "Download Backup"
4. Save the `.db` file

### Restore
1. Stop the server
2. Replace `data/memorial.db` with backup file
3. Restart the server

## Tech Stack

- **Backend**: Node.js, Express
- **Database**: SQLite (better-sqlite3)
- **Frontend**: Vanilla HTML/CSS/JS
- **File Uploads**: Multer

## License

Government of Kerala - Department of Cultural Affairs
