# Faculty Timetable Backend

This is the backend API server for the Faculty Timetable Management System, built with Node.js, Express, and MongoDB.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB installation)
- npm or yarn package manager

### Installation

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   - The `.env` file is already configured with MongoDB Atlas connection
   - If you need to change the MongoDB URI, edit `MONGODB_URI` in `.env`
   - Default configuration:
     ```
     NODE_ENV=development
     PORT=5000
     MONGODB_URI=your_mongodb_connection_string_here
     FRONTEND_URL=http://localhost:5173
     ```

4. **Seed the database with faculty data:**
   ```bash
   npm run seed
   ```
   This will import all 46 faculty records from `../src/data/facultytimetable.json` into MongoDB.

5. **Start the development server:**
   ```bash
   npm run dev
   ```
   Server will start at `http://localhost:5000`

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection configuration
├── controllers/
│   └── facultyController.js  # API business logic
├── models/
│   └── Faculty.js         # Mongoose schema for faculty
├── routes/
│   └── facultyRoutes.js   # API route definitions
├── scripts/
│   └── seedData.js        # Database seeding script
├── .env                   # Environment variables
├── package.json           # Dependencies and scripts
├── server.js              # Express server entry point
└── README.md              # This file
```

## 🔌 API Endpoints

### Faculty Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check endpoint |
| GET | `/api/faculty` | Get all faculty (with pagination & search) |
| GET | `/api/faculty/stats` | Get faculty statistics |
| GET | `/api/faculty/designations` | Get all unique designations |
| GET | `/api/faculty/:id` | Get faculty by ID |
| GET | `/api/faculty/name/:name` | Get faculty by name |
| GET | `/api/faculty/:id/timetable/:day` | Get faculty timetable for specific day |
| POST | `/api/faculty` | Create new faculty |
| PUT | `/api/faculty/:id` | Update faculty |
| DELETE | `/api/faculty/:id` | Delete faculty |

### Query Parameters

**GET /api/faculty:**
- `page` (default: 1) - Page number
- `limit` (default: 10) - Items per page
- `search` - Search by faculty name or designation
- `designation` - Filter by designation

**Example:**
```
GET /api/faculty?page=1&limit=20&search=sharma&designation=Assistant Professor
```

## 📊 Data Model

### Faculty Schema

```javascript
{
  faculty_name: String,           // Required
  faculty_designation: String,    // Required
  contact: String,               // 10-digit number
  timetable: [
    {
      day: String,               // "Monday" to "Friday"
      allocated_shift: String,   // "Shift 1" or "Shift 2"
      slots: [
        {
          period: Number,        // 1-11
          time: String,          // "08:50 AM - 09:40 AM"
          subject: String,       // Course name
          class: String,         // Class/batch name
          type: String          // "Lecture", "Lab", "Tutorial"
        }
      ]
    }
  ]
}
```

## 🛠️ NPM Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start development server with nodemon |
| `npm run seed` | Import faculty data from JSON to MongoDB |

## 🔧 Development

### Adding New API Endpoints

1. Define controller function in `controllers/facultyController.js`
2. Add route in `routes/facultyRoutes.js`
3. Import and use the route in `server.js`

### Updating the Data Model

1. Modify schema in `models/Faculty.js`
2. Update seed script if needed in `scripts/seedData.js`
3. Re-run `npm run seed` to update database

## 🐛 Troubleshooting

### Connection Issues

If you can't connect to MongoDB:
- Verify your MongoDB Atlas credentials
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure `MONGODB_URI` in `.env` is correct

### Port Already in Use

If port 5000 is already in use:
- Change `PORT` in `.env` to another port (e.g., 5001)
- Update `VITE_API_URL` in frontend `.env` accordingly

### Seed Script Fails

If seeding fails:
- Ensure MongoDB connection is successful
- Check if `facultytimetable.json` exists in `src/data/`
- Verify JSON file format is correct

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | development |
| `PORT` | Server port | 5000 |
| `MONGODB_URI` | MongoDB connection string | See `.env` |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:5173 |

## 🚀 Deployment

### Production Build

1. Set `NODE_ENV=production` in `.env`
2. Install production dependencies: `npm install --production`
3. Start server: `npm start`

### Recommended Platforms

- **Backend:** Heroku, Railway, Render, or DigitalOcean
- **Database:** MongoDB Atlas (already configured)

## 📄 License

This project is part of the Faculty Timetable Management System for Karnavati University.

## 🤝 Support

For issues or questions, contact the development team.
