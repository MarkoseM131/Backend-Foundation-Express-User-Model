# MERN Project - Backend Foundation: Express & User Model

A full-stack MERN (MongoDB, Express, React, Node.js) project with a complete backend foundation featuring user authentication and management.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Architecture](#architecture)
- [Security](#security)
- [Folder Structure](#folder-structure)

## 🎯 Project Overview

This is a **Creator's Platform** backend built with Node.js, Express, and MongoDB. It provides secure user registration, authentication, and profile management through a RESTful API.

### Backend Features:
- ✅ User registration with secure password hashing
- ✅ User profile management (CRUD operations)
- ✅ MongoDB database integration with Mongoose
- ✅ Password hashing with bcrypt (10 rounds)
- ✅ Comprehensive input validation
- ✅ Error handling and status codes
- ✅ RESTful API design
- ✅ CORS enabled for frontend integration
- ✅ Environment variable configuration

## 🚀 Features

### Core Features
- **User Registration**: Securely register new users with email validation and password hashing
- **User Management**: Full CRUD operations for user profiles
- **Database Integration**: MongoDB with Mongoose ODM for data persistence
- **Security**: 
  - Password hashing with bcrypt
  - Email validation regex pattern
  - Input validation and sanitization
  - Passwords never returned in API responses
- **Error Handling**: Comprehensive error messages and HTTP status codes
- **API Documentation**: Clear endpoint documentation below

## 📁 Project Structure

```
MERN project/
├── server/
│   ├── config/
│   │   └── database.js          # MongoDB connection configuration
│   ├── controllers/
│   │   └── userController.js    # Business logic for user operations
│   ├── models/
│   │   └── user.js              # User schema with validation
│   ├── routes/
│   │   └── userRoutes.js        # API route definitions
│   ├── index.js                 # Main Express server file
│   └── .env                     # Environment variables (not committed)
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── package.json                 # Root package.json with scripts
├── .gitignore                   # Git ignore rules
└── README.md                    # This file
```

## 📦 Prerequisites

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **MongoDB** (Local or MongoDB Atlas account)
- **Postman** or REST Client for API testing (optional)

## 🔧 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/MarkoseM131/Backend-Foundation-Express-User-Model.git
cd "MERN project"
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Dependencies included:
# - express: Web framework
# - mongoose: MongoDB ODM
# - bcrypt: Password hashing
# - cors: Cross-origin resource sharing
# - dotenv: Environment variable management
# - nodemon: Development auto-reload
# - concurrently: Run multiple commands simultaneously
```

## ⚙️ Configuration

### 1. Create Environment Variables
Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/creators-platform?retryWrites=true&w=majority
NODE_ENV=development
```

### 2. MongoDB Setup Options

**Option A: MongoDB Atlas (Cloud - Recommended)**
1. Visit [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Click "Connect" → "Connect your application"
4. Copy connection string and replace `<password>` and add database name

**Option B: Local MongoDB**
```env
MONGODB_URI=mongodb://localhost:27017/creators-platform
```

Ensure MongoDB is running locally:
```bash
mongod
```

## ▶️ Running the Application

### Development Mode (Both Server and Client)
```bash
npm run dev
```
- Server runs on `http://localhost:5000`
- Client runs on `http://localhost:5173`

### Server Only
```bash
npm run server
```
- Express server runs on `http://localhost:5000`
- Auto-reloads with nodemon on file changes

### Client Only
```bash
npm run client
```
- React dev server with Vite

### Health Check
```bash
curl http://localhost:5000/api/health
```
Expected Response:
```json
{
  "message": "Server is running!",
  "timestamp": "2026-03-09T10:30:45.123Z",
  "database": "Connected"
}
```

## 📡 API Endpoints

### Base URL
```
http://localhost:5000/api/users
```

### 1. Register User
**Endpoint:** `POST /api/users/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "65b1234567890abcdef",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2026-03-09T10:30:45.123Z",
    "updatedAt": "2026-03-09T10:30:45.123Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

### 2. Get All Users
**Endpoint:** `GET /api/users`

**Success Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "65b1234567890abcdef",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2026-03-09T10:30:45.123Z",
      "updatedAt": "2026-03-09T10:30:45.123Z"
    }
  ]
}
```

### 3. Get User by ID
**Endpoint:** `GET /api/users/:id`

**Example:** `GET /api/users/65b1234567890abcdef`

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "65b1234567890abcdef",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2026-03-09T10:30:45.123Z",
    "updatedAt": "2026-03-09T10:30:45.123Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "User not found"
}
```

### 4. Update User
**Endpoint:** `PUT /api/users/:id`

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "_id": "65b1234567890abcdef",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "createdAt": "2026-03-09T10:30:45.123Z",
    "updatedAt": "2026-03-09T10:35:20.456Z"
  }
}
```

### 5. Delete User
**Endpoint:** `DELETE /api/users/:id`

**Example:** `DELETE /api/users/65b1234567890abcdef`

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

## 🧪 Testing

### Using Postman

1. **Import the API**
   - Create a new collection
   - Add requests for each endpoint

2. **Test Registration**
   ```
   POST http://localhost:5000/api/users/register
   Content-Type: application/json
   
   {
     "name": "Test User",
     "email": "test@example.com",
     "password": "testPass123"
   }
   ```

3. **Test Get All Users**
   ```
   GET http://localhost:5000/api/users
   ```

4. **Test Error Cases**
   - Duplicate email registration
   - Missing required fields
   - Invalid email format
   - Non-existent user ID

### Using VS Code REST Client

Create a `requests.http` file:
```http
### Register User
POST http://localhost:5000/api/users/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "testPass123"
}

### Get All Users
GET http://localhost:5000/api/users

### Get User by ID
GET http://localhost:5000/api/users/65b1234567890abcdef

### Update User
PUT http://localhost:5000/api/users/65b1234567890abcdef
Content-Type: application/json

{
  "name": "Updated Name",
  "email": "updated@example.com"
}

### Delete User
DELETE http://localhost:5000/api/users/65b1234567890abcdef
```

## 🏗️ Architecture

### MVC Pattern
The backend follows the MVC (Model-View-Controller) pattern:

**Model Layer** (`server/models/User.js`)
- Defines data schema with validation
- Handles database interactions through Mongoose

**Controller Layer** (`server/controllers/userController.js`)
- Contains business logic
- Handles request processing and validation
- Manages database operations

**Routes Layer** (`server/routes/userRoutes.js`)
- Defines API endpoints
- Maps routes to controller functions

**Config Layer** (`server/config/database.js`)
- Database connection management
- Environment configuration

### Data Flow
```
Client Request
    ↓
Express Router
    ↓
Controller (Validation & Logic)
    ↓
Mongoose Model
    ↓
MongoDB Database
    ↓
Response to Client
```

## 🔒 Security Features

### 1. Password Hashing
- Uses **bcrypt** with 10 salt rounds
- Passwords hashed before storage
- Original password never returned in responses

Example:
```
Plain: "myPassword123"
Hashed: "$2b$10$N9qo8uLOickgx2ZMRZoMye..."
```

### 2. Input Validation
- **Name**: Required, 2-50 characters, trimmed
- **Email**: Required, unique, valid format, lowercase, trimmed
- **Password**: Required, minimum 6 characters

### 3. Data Protection
- Password field excluded from queries by default
- Passwords explicitly removed from responses
- Email uniqueness constraint at database level

### 4. Error Handling
- No sensitive information leaked in error messages
- Proper HTTP status codes
- Consistent error response format

## 📝 User Schema

```javascript
{
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 50,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Invalid email']
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}
```

## 🔄 Development Workflow

### Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### Make Changes
- Add/modify files
- Test functionality
- Commit changes

### Push and Create PR
```bash
git add .
git commit -m "Your commit message"
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

## 🐛 Troubleshooting

| Error | Solution |
|-------|----------|
| `Cannot find module 'mongoose'` | Run `npm install mongoose bcrypt` in project root |
| `MONGODB_URI is undefined` | Check `.env` file has `MONGODB_URI` and restart server |
| `MongoServerError: connect ECONNREFUSED` | Ensure MongoDB is running or verify Atlas connection string |
| `Port 5000 already in use` | Change PORT in `.env` or kill process on port 5000 |
| `ValidationError: email is required` | Ensure POST request includes all required fields |
| `Duplicate key error` | Email already exists; use different email |

## 📚 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas Guide](https://www.mongodb.com/docs/atlas/)
- [Bcrypt Documentation](https://www.npmjs.com/package/bcrypt)
- [RESTful API Design Best Practices](https://restfulapi.net/)
- [HTTP Status Codes](https://httpwg.org/specs/rfc7231.html#status.codes)

## 🎓 Assignment Completion

This project fulfills the "Backend Foundation: Express & User Model" assignment with:

✅ Database configuration (MongoDB + Mongoose)
✅ User model with validation
✅ Password hashing (bcrypt)
✅ CRUD operations (Create, Read, Update, Delete)
✅ RESTful API endpoints
✅ Error handling
✅ Tested functionality
✅ GitHub Pull Request
✅ Video demonstration

## 📄 License

This project is part of the Kalvium MERN Course.

## 👨‍💻 Author

**Markose M**
- GitHub: [@MarkoseM131](https://github.com/MarkoseM131)

## 🤝 Contributing

For now, this is a learning project. Contributions will be reviewed by instructors.

---

**Last Updated:** March 9, 2026
**Status:** Backend Foundation Complete ✅
