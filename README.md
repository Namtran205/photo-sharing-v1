# Photo Sharing Application

Fullstack photo sharing application với Frontend (React) và Backend (Node.js/Express) tách biệt.

## 📁 Cấu trúc Project

```
photo-sharing-v1/
├── 📂 frontend/                        # React Frontend
│   ├── src/
│   │   ├── components/                 # React components
│   │   │   ├── TopBar/
│   │   │   ├── UserList/
│   │   │   ├── UserDetail/
│   │   │   └── UserPhotos/
│   │   ├── api.js                      # API service to call backend
│   │   ├── models.js                   # Mock data (for demo)
│   │   ├── App.js
│   │   └── ...
│   ├── public/
│   ├── package.json
│   └── README.md
│
├── 📂 backend/                         # Node.js/Express Backend
│   ├── api/                            # API logic
│   │   └── fetchModelData.js
│   ├── models/                         # Data models
│   │   └── models.js                   # User, photo, comment models
│   ├── data/                           # Database seeds (future)
│   ├── package.json
│   ├── server.js                       # Express server entry point
│   ├── .gitignore
│   └── README.md
│
└── README.md                           # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js >= 14
- npm hoặc yarn

### Frontend

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend chạy tại `http://localhost:3000`

### Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start server
npm start
```

Backend chạy tại `http://localhost:5000`

## 🔄 How It Works

1. **Frontend** (React) - User interface tại port 3000
   - Shows user list
   - Displays user details
   - Shows user photos
   - Communicates với backend via API calls

2. **Backend** (Node.js/Express) - API server tại port 5000
   - Provides RESTful API endpoints
   - Manages user, photo, comment data
   - Currently using mock data (models.js)

## 📡 API Endpoints

```
Frontend API Service: frontend/src/api.js

Backend Endpoints:
GET  /api/users                  # Get all users
GET  /api/users/:userId          # Get user by ID
GET  /api/users/:userId/photos   # Get user's photos
GET  /api/schema                 # Get schema info
GET  /api/health                 # Health check
```

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router DOM 6
- Material-UI (MUI) 5
- Emotion (CSS-in-JS)

### Backend
- Node.js
- Express.js 4
- CORS enabled
- RESTful API

## 📝 Development Notes

### Current Status
- ✅ Frontend components setup
- ✅ Backend server structure
- ✅ API service layer ready
- ⏳ Database integration (upcoming)
- ⏳ Authentication (upcoming)

### Next Steps
1. Setup database (MongoDB/SQL)
2. Implement authentication
3. Add comment creation
4. Implement photo upload
5. Add user profile editing

## 🔗 Integration Guide

**Frontend calling Backend:**
```javascript
import * as api from './api';

// Fetch users
const users = await api.fetchUsers();

// Fetch specific user
const user = await api.fetchUser(userId);

// Fetch user photos
const photos = await api.fetchUserPhotos(userId);
```

## 📚 Documentation

- [Frontend Documentation](./frontend/README.md)
- [Backend Documentation](./backend/README.md)

## ⚠️ CORS Configuration

Khi chạy frontend và backend trên ports khác nhau, CORS phải được enable (đã setup sẵn ở backend).

## 🔐 Notes
- Mock data hiện được sử dụng - Replace với real database
- Frontend và Backend có thể deploy riêng lẻ
- Production setup cần environment variables (.env)
