# MERN Creator's Platform - Full-Stack Foundation

A complete full-stack MERN (MongoDB, Express, React, Node.js) application featuring a **Blog Creator Platform** with backend user management and frontend routing foundation.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Frontend Pages](#frontend-pages)
- [Testing](#testing)
- [Architecture](#architecture)
- [Security](#security)
- [Folder Structure](#folder-structure)

## 🎯 Project Overview

This is a **Creator's Platform** - a full-stack web application built with the MERN stack. It provides a solid foundation for content creators to manage their blogs and user accounts.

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

### Frontend Features:

- ✅ React application with Vite build tool
- ✅ Client-side routing with React Router v6
- ✅ Responsive layout with Header and Footer components
- ✅ Page components: Home, Login, Register, Dashboard, 404
- ✅ Clean folder structure and component organization
- ✅ No page reloads for internal navigation
- ✅ Professional UI placeholders for future features

## 🚀 Features

### Backend Core Features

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

### Frontend Core Features

- **Modern React App**: Built with React 19 and Vite for fast development
- **Routing System**: React Router v6 for seamless navigation
- **Component Architecture**: Organized layout and page components
- **User Interface**: Clean, professional design with placeholder content
- **Responsive Design**: Mobile-friendly layout structure
- **Navigation**: Header with menu links, footer with branding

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
│   │   ├── components/
│   │   │   └── layout/
│   │   │       ├── Header.jsx   # Navigation header component
│   │   │       └── Footer.jsx   # Footer component
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Home page component
│   │   │   ├── Login.jsx        # Login page component
│   │   │   ├── Register.jsx     # Registration page component
│   │   │   ├── Dashboard.jsx    # User dashboard component
│   │   │   └── NotFound.jsx     # 404 error page component
│   │   ├── App.jsx              # Main app component with routing
│   │   ├── main.jsx             # App entry point
│   │   └── index.css            # Global styles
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
# Install root dependencies (includes concurrently for running both server and client)
npm install

# Install client dependencies
cd client
npm install
cd ..

# Root Dependencies included:
# - express: Web framework
# - mongoose: MongoDB ODM
# - bcrypt: Password hashing
# - cors: Cross-origin resource sharing
# - dotenv: Environment variable management
# - nodemon: Development auto-reload
# - concurrently: Run multiple commands simultaneously

# Client Dependencies included:
# - react: UI library
# - react-dom: React DOM rendering
# - react-router-dom: Client-side routing
# - @vitejs/plugin-react: Vite React plugin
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

### Development Mode (Full Stack - Recommended)

```bash
npm run dev
```

This runs both server and client concurrently:

- **Backend Server**: `http://localhost:5000`
- **Frontend Client**: `http://localhost:5173` (or next available port)

### Individual Services

**Server Only:**

```bash
npm run server
# Server: http://localhost:5000
```

**Client Only:**

```bash
npm run client
# Client: http://localhost:5173
```

### Production Build

```bash
# Build the client
cd client
npm run build
cd ..

# Start production server (serves built client)
npm start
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

## 🌐 Frontend Pages

The React frontend provides a clean, professional interface for the Creator's Platform with the following pages:

### Available Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Welcome page with platform overview |
| `/login` | Login | User authentication form |
| `/register` | Register | New user registration form |
| `/dashboard` | Dashboard | User dashboard with activity overview |
| `/*` | NotFound | 404 error page for invalid routes |

### Page Features

- **Home Page**: Introduction to the Blog Creator Platform with feature previews
- **Login Page**: Email/password login form with registration link
- **Register Page**: User registration form with login link
- **Dashboard Page**: User activity overview (posts, followers, etc.)
- **404 Page**: Friendly error page with navigation back to home

### Navigation

- **Header Component**: Contains platform title and navigation menu
- **Footer Component**: Copyright and branding information
- **Client-side Routing**: Smooth navigation without page reloads using React Router
- **Responsive Design**: Mobile-friendly layout structure

### Future Enhancements

The current implementation provides placeholders for:
- Blog post creation and management
- User profile customization
- Comment systems
- Analytics dashboards
- Social features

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

| Error                                    | Solution                                                    |
| ---------------------------------------- | ----------------------------------------------------------- |
| `Cannot find module 'mongoose'`          | Run `npm install mongoose bcrypt` in project root           |
| `MONGODB_URI is undefined`               | Check `.env` file has `MONGODB_URI` and restart server      |
| `MongoServerError: connect ECONNREFUSED` | Ensure MongoDB is running or verify Atlas connection string |
| `Port 5000 already in use`               | Change PORT in `.env` or kill process on port 5000          |
| `ValidationError: email is required`     | Ensure POST request includes all required fields            |
| `Duplicate key error`                    | Email already exists; use different email                   |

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
✅ GitHub Pull Request with comprehensive documentation
✅ Video demonstration

### Assignment Requirements Met

**1. Database Configuration** ✅

- Connected MongoDB using Mongoose
- Used environment variables for connection string
- Proper error handling and connection feedback

**2. User Model** ✅

- Fields: name, email, password with validation
- Email uniqueness constraint
- Password hashing with bcrypt
- Timestamps for created and updated

**3. Controllers** ✅

- registerUser - Secure registration with password hashing
- getAllUsers - Fetch all users without passwords
- getUserById - Get specific user by ID
- updateUser - Update user information
- deleteUser - Delete user account

**4. Routes** ✅

- POST /api/users/register
- GET /api/users
- GET /api/users/:id
- PUT /api/users/:id
- DELETE /api/users/:id

**5. Server Integration** ✅

- Connected database in server/index.js
- Registered user routes
- CORS middleware configured
- JSON parsing enabled

**6. API Testing** ✅

- All endpoints tested in Postman
- Password validation working
- Error handling verified
- Database storage confirmed

### Submission Files

- **Repository:** https://github.com/MarkoseM131/Backend-Foundation-Express-User-Model
- **Pull Request:** Submitted with feature/backend-foundation branch

### Submission Files

- **Repository:** https://github.com/MarkoseM131/Backend-Foundation-Express-User-Model
- **Pull Request:** Submitted with feature/backend-foundation branch
- **Video Demonstration:** [Add your video link here]

## 🎬 Video Demonstration Guide

Your video should include (3-5 minutes total):

### Part 1: Code Walkthrough (1-2 minutes)

- Show folder structure: config/, models/, controllers/, routes/
- Explain User schema in models/user.js
  - Fields: name, email, password
  - Validation rules
- Show password hashing in userController.js
  - bcrypt implementation
  - Hash storage in database
- Explain routes mapping to controllers

### Part 2: Testing Demo (2-3 minutes)

- Start server: `npm run server`
- Show success messages:
  ```
  ✅ MongoDB connected successfully
  🚀 Server running on http://localhost:5000
  ```
- Test endpoints in Postman:
  1. **Health Check** - GET /api/health
  2. **Register User** - POST /api/users/register with valid JSON
  3. **Get All Users** - GET /api/users (show multiple users)
  4. **Get Single User** - GET /api/users/:id (by ID)
  5. **Error Case** - Try registering duplicate email (show 400 error)
- Show API responses with proper status codes

### Part 3: Database Verification (30 seconds)

- Open MongoDB Atlas or Compass
- Show creators-platform database
- Show users collection with registered users
- Zoom in on a hashed password
- Confirm password format: `$2b$10$...` (bcrypt hash)

## 🧪 Quick Test Commands

### Using curl

```bash
# Register a user
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123"}'

# Get all users
curl http://localhost:5000/api/users

# Get single user
curl http://localhost:5000/api/users/YOUR_USER_ID

# Health check
curl http://localhost:5000/api/health
```

## ✨ Challenge Tasks (Optional Enhancements)

### Challenge 1: Add More User Fields

Extend the User schema with additional fields based on your platform:

```javascript
// For Creator Platform
bio: { type: String, maxlength: 500 },
website: { type: String, match: [/^https?:\/\/.+/, 'Invalid URL'] },
socialLinks: {
  twitter: String,
  linkedin: String,
  instagram: String
},
profileImage: String,
isVerified: { type: Boolean, default: false }
```

### Challenge 2: Add Email Verification

Create a new endpoint to check email availability:

```bash
GET /api/users/email/available?email=test@example.com
```

Returns:

```json
{
  "available": true,
  "email": "test@example.com"
}
```

### Challenge 3: Add Search Functionality

Add user search by name:

```bash
GET /api/users/search?name=john
```

Implement using MongoDB regex:

```javascript
const regex = new RegExp(searchTerm, "i");
const users = await User.find({ name: regex }).select("-password");
```

### Challenge 4: API Documentation File

Create `API.md` with:

- All endpoint details
- Request/response examples
- Error codes and meanings
- Authentication notes
- Rate limiting info

## 📋 Completion Checklist

Before submission, verify:

- [ ] Server starts without errors: `npm run server`
- [ ] MongoDB connection shows success message
- [ ] Health check endpoint works: GET /api/health
- [ ] Can register user: POST /api/users/register
- [ ] Can get all users: GET /api/users
- [ ] Can get single user: GET /api/users/:id
- [ ] Can update user: PUT /api/users/:id
- [ ] Can delete user: DELETE /api/users/:id
- [ ] Password is hashed in database (starts with $2b$10$)
- [ ] Password not returned in API responses
- [ ] Error handling works (duplicate email, missing fields)
- [ ] Code is clean with proper comments
- [ ] .env file is NOT committed
- [ ] node_modules are NOT committed
- [ ] Pull Request created with description
- [ ] Video demonstration recorded and uploaded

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
