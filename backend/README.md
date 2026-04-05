# Photo Sharing Backend - Lab 2

Node.js/Express backend server for the Photo Sharing application.

## ✨ Features Implemented

### Problem 2: Fetch model data from the web server (20 points)
- ✅ **Server Setup** - Express.js server with CORS enabled
- ✅ **API Endpoints** - All required endpoints implemented:
  - `GET /test/info` - Returns schema info for testing
  - `GET /user/list` - Returns all users
  - `GET /user/:id` - Returns user by ID
  - `GET /photosOfUser/:id` - Returns photos for user
- ✅ **Models Import** - Uses models.js for data
- ✅ **Static Files** - Serves image files from `/images`

## 📁 Project Structure

```
backend/
├── api/
│   └── fetchModelData.js       # Helper functions (optional utilities)
├── models/
│   └── models.js              # User, photo, comment data models
├── data/                       # Reserved for future database
├── server.js                  # Express server setup and routes
├── package.json               # Dependencies
├── .gitignore                 # Git configuration
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 14
- npm >= 6

### Installation

```bash
cd backend
npm install
```

This installs:
- `express` - Web framework
- `cors` - Cross-Origin Resource Sharing support

### Running the Server

**Development Mode:**
```bash
npm start
```

Server runs on `http://localhost:3000`

**With Nodemon (auto-restart on changes):**
```bash
npm run dev
```

## 📡 API Endpoints

### 1. GET /test/info
Returns schema information for testing.

**URL:** `http://localhost:3000/test/info`

**Response:**
```json
{
  "_id": "57231f1b30e4351f4e9f4bf6",
  "__v": 0,
  "load_date_time": "Fri Apr 29 2016 01:45:15 GMT-0700 (PDT)"
}
```

### 2. GET /user/list
Returns array of all users in the system.

**URL:** `http://localhost:3000/user/list`

**Response:**
```json
[
  {
    "_id": "57231f1a30e4351f4e9f4bd7",
    "first_name": "Ian",
    "last_name": "Malcolm",
    "location": "Austin, TX",
    "description": "Should've stayed in the car.",
    "occupation": "Mathematician"
  },
  ...
]
```

### 3. GET /user/:id
Returns user details by ID.

**URL:** `http://localhost:3000/user/57231f1a30e4351f4e9f4bd7`

**Response:**
```json
{
  "_id": "57231f1a30e4351f4e9f4bd7",
  "first_name": "Ian",
  "last_name": "Malcolm",
  "location": "Austin, TX",
  "description": "Should've stayed in the car.",
  "occupation": "Mathematician"
}
```

**Error Response (404):**
```json
{
  "error": "User not found"
}
```

### 4. GET /photosOfUser/:id
Returns array of photos for the specified user.

**URL:** `http://localhost:3000/photosOfUser/57231f1a30e4351f4e9f4bd7`

**Response:**
```json
[
  {
    "_id": "57231f1a30e4351f4e9f4bde",
    "date_time": "2009-09-13 20:00:00",
    "file_name": "malcolm2.jpg",
    "user_id": "57231f1a30e4351f4e9f4bd7",
    "comments": [
      {
        "_id": "57231f1a30e4351f4e9f4be9",
        "date_time": "2012-09-02 14:01:00",
        "comment": "Learning new programming languages is hard...",
        "user": { ... },
        "photo_id": "57231f1a30e4351f4e9f4bde"
      },
      ...
    ]
  },
  ...
]
```

### 5. GET /images/:filename
Serves image files for photos.

**URL:** `http://localhost:3000/images/malcolm1.jpg`

**Response:** Binary image file

**Available Images:**
- malcolm1.jpg, malcolm2.jpg
- ripley1.jpg, ripley2.jpg
- kenobi1.jpg, kenobi2.jpg, kenobi3.jpg, kenobi4.jpg
- took1.jpg, took2.jpg
- ouster.jpg
- ludgate1.jpg

## 🔧 Server Configuration

### Port Configuration
Default port: `3000`

To use different port:
```bash
PORT=5000 npm start
```

### CORS Configuration
CORS is enabled for all origins by default:
```javascript
app.use(cors());
```

To restrict to specific frontend URL:
```javascript
app.use(cors({
  origin: 'http://localhost:3000'
}));
```

### Static File Serving
Images are served from `/frontend/src/images`:
```javascript
app.use('/images', express.static(path.join(__dirname, '..', 'frontend', 'src', 'images')));
```

## 📝 Models (models.js)

The `models.js` file provides four primary functions:

### models.userListModel()
Returns array of all user objects.

```javascript
const users = models.userListModel();
// Returns: [user1, user2, ...]
```

### models.userModel(userId)
Returns user object by ID.

```javascript
const user = models.userModel('57231f1a30e4351f4e9f4bd7');
// Returns: { _id, first_name, last_name, ... }
```

### models.photoOfUserModel(userId)
Returns array of photo objects for user.

```javascript
const photos = models.photoOfUserModel('57231f1a30e4351f4e9f4bd7');
// Returns: [photo1, photo2, ...]
```

### models.schemaModel()
Returns schema information object.

```javascript
const schema = models.schemaModel();
// Returns: { _id, __v, load_date_time }
```

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** 4.18.2 - Web framework
- **CORS** 2.8.5 - Cross-origin support
- **Nodemon** 3.0.1 - Development auto-reload (dev dependency)

## 📦 package.json Scripts

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

## 🧪 Testing the API

### Using Browser
Visit these URLs directly in browser:
```
http://localhost:3000/test/info
http://localhost:3000/user/list
http://localhost:3000/user/57231f1a30e4351f4e9f4bd7
http://localhost:3000/photosOfUser/57231f1a30e4351f4e9f4bd7
```

### Using curl
```bash
curl http://localhost:3000/user/list
curl http://localhost:3000/user/57231f1a30e4351f4e9f4bd7
```

### Using Postman
1. Create new GET request
2. Enter URL (e.g., `http://localhost:3000/user/list`)
3. Click Send
4. View response in JSON format

## 🔗 Frontend Integration

The frontend (React) calls these endpoints using the `fetchModel` function:

```javascript
// In frontend/src/api.js
const data = await fetchModel('/user/list');
const user = await fetchModel('/user/57231f1a30e4351f4e9f4bd7');
```

## 📚 Data Schema

### User Object
```javascript
{
  _id: String,           // Unique identifier
  first_name: String,    // First name
  last_name: String,     // Last name
  location: String,      // User's location
  description: String,   // Brief description
  occupation: String     // User's occupation
}
```

### Photo Object
```javascript
{
  _id: String,           // Unique identifier
  user_id: String,       // ID of photo owner
  date_time: String,     // ISO datetime string
  file_name: String,     // Image file name (in /images)
  comments: [Comment]    // Array of comments
}
```

### Comment Object
```javascript
{
  _id: String,           // Unique identifier
  photo_id: String,      // ID of commented photo
  date_time: String,     // ISO datetime string
  comment: String,       // Comment text
  user: User            // User object (who made comment)
}
```

### Schema Info Object
```javascript
{
  _id: String,           // Schema identifier
  __v: Number,          // Version number
  load_date_time: String // ISO datetime string
}
```

## ⚠️ Error Handling

### 404 - Not Found
```json
{
  "error": "Route not found: GET /invalid-route"
}
```

### 404 - User Not Found
```json
{
  "error": "User not found"
}
```

### 500 - Server Error
```json
{
  "error": "Error message details"
}
```

## 🚀 Deployment Notes

### Environment Variables
```bash
PORT - Server port (default: 3000)
NODE_ENV - Environment (development/production)
```

### Development vs Production
- Development: Use `npm run dev` with nodemon
- Production: Use `npm start` with node

## 📋 Checklist for Lab 2 - Problem 2

- ✅ Server running on port 3000
- ✅ CORS enabled for frontend requests
- ✅ All 4 API endpoints working
- ✅ JSON responses formatted correctly
- ✅ Image file serving working
- ✅ Error handling for missing users
- ✅ models.js imported and used
- ✅ HTTP GET requests returning data

## 🐛 Troubleshooting

### Port already in use
```bash
# Use different port
PORT=5000 npm start

# Or kill existing process
# On Windows: netstat -ano | findstr :3000
# On Mac/Linux: lsof -i :3000
```

### CORS errors in frontend
- Verify CORS is enabled: `app.use(cors())`
- Check frontend proxy settings in package.json
- Ensure backend is running before frontend

### Images not loading
- Check file exists in `frontend/src/images/`
- Verify image file names match models.js
- Check `/images` route is correctly configured

## 📞 Support

For issues or questions:
1. Check that server is running (`npm start`)
2. Verify endpoints using browser or curl
3. Check backend console for errors
4. Verify frontend can connect to backend

## 📚 References

- [Express.js Documentation](https://expressjs.com/)
- [CORS Middleware](https://github.com/expressjs/cors)
- [Node.js Documentation](https://nodejs.org/docs/)

