# Fullstack JWT Authentication App

A modern, production-ready fullstack authentication application built with **Express.js** and **React**, featuring JWT-based authentication with refresh token rotation and secure cookie handling.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Project](#running-the-project)
- [API Endpoints](#api-endpoints)
- [Authentication Flow](#authentication-flow)
- [Scripts](#scripts)
- [Environment Variables](#environment-variables)

---

## 🎯 Overview

This project demonstrates a complete authentication system with:
- User registration and login
- JWT access tokens with automatic refresh
- Secure HTTP-only cookies
- Protected routes
- Role-based access control ready architecture
- Type-safe backend with TypeScript
- Modern React frontend with routing
- Responsive UI with Tailwind CSS

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js 5.2.1
- **Database**: MongoDB with Mongoose 9.1.5
- **Authentication**: JWT (jsonwebtoken 9.0.3)
- **Encryption**: Bcrypt 6.0.0
- **Validation**: Zod 4.3.6
- **Development**: Nodemon 3.1.11, TSX 4.21.0
- **Type Safety**: TypeScript 5.9.3

### Frontend
- **Framework**: React 19.2.0
- **Router**: React Router 7.13.0
- **HTTP Client**: Axios 1.13.4
- **Styling**: Tailwind CSS 4.1.18
- **Build Tool**: Vite 7.2.4
- **Linting**: ESLint 9.39.1
- **Type Safety**: TypeScript ~5.9.3

---

## ✨ Features

### Authentication & Security
- ✅ User registration with password hashing (Bcrypt)
- ✅ Secure login with JWT tokens
- ✅ Access token + Refresh token pattern
- ✅ HTTP-only cookie storage
- ✅ CORS enabled with credentials support
- ✅ Input validation with Zod schemas
- ✅ Protected routes with middleware

### User Management
- ✅ User profile retrieval
- ✅ Secure token refresh mechanism
- ✅ Logout functionality
- ✅ Session management

### Frontend Features
- ✅ Login page with form validation
- ✅ Dashboard page (protected)
- ✅ Profile page (protected)
- ✅ Protected route component
- ✅ Automatic token refresh on app load
- ✅ Navigation between pages
- ✅ State management with Zustand-like store

### Developer Experience
- ✅ Hot module reload (HMR) with Nodemon/Vite
- ✅ Full TypeScript support
- ✅ Comprehensive error handling middleware
- ✅ Health check endpoint
- ✅ ESLint configuration

---

## 📁 Project Structure

```
fullstack-jwt/
├── backend/                          # Express.js API server
│   ├── src/
│   │   ├── app.ts                   # Express app setup & middleware
│   │   ├── server.ts                # Server entry point
│   │   ├── config/
│   │   │   └── db.ts                # MongoDB connection config
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts   # Register & login logic
│   │   │   ├── logout.controller.ts # Logout handler
│   │   │   └── refresh.controller.ts # Token refresh logic
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.ts   # JWT verification
│   │   │   ├── error.middleware.ts  # Global error handler
│   │   │   └── validate.middleware.ts # Schema validation
│   │   ├── models/
│   │   │   └── user.model.ts        # MongoDB User schema
│   │   ├── routes/
│   │   │   ├── auth.route.ts        # /api/auth routes
│   │   │   ├── health.route.ts      # Health check
│   │   │   ├── logout.route.ts      # /api/auth/logout
│   │   │   ├── protected.route.ts   # Protected endpoints
│   │   │   └── refresh.route.ts     # Token refresh endpoint
│   │   ├── services/
│   │   │   └── auth.service.ts      # Business logic
│   │   ├── types/
│   │   │   ├── express.d.ts         # Express type extensions
│   │   │   └── user.types.ts        # User type definitions
│   │   ├── utils/
│   │   │   └── jwt.ts               # JWT utility functions
│   │   └── validators/
│   │       ├── auth.schema.ts       # Zod schemas
│   │       └── auth.validator.ts    # Validation logic
│   ├── package.json
│   ├── tsconfig.json
│   └── pnpm-lock.yaml
│
├── frontend/                         # React + Vite application
│   ├── src/
│   │   ├── App.tsx                  # Root component
│   │   ├── main.tsx                 # Entry point
│   │   ├── App.css                  # App styles
│   │   ├── index.css                # Global styles
│   │   ├── api/
│   │   │   └── axios.ts             # Axios instance config
│   │   ├── auth/
│   │   │   └── authStore.ts         # Auth state management
│   │   ├── pages/
│   │   │   ├── Login.tsx            # Login page
│   │   │   ├── Dashboard.tsx        # Dashboard page
│   │   │   ├── Profile.tsx          # User profile page
│   │   │   └── Protected.tsx        # Protected route wrapper
│   │   └── routes/
│   │       └── AppRoutes.tsx        # Route configuration
│   ├── public/                      # Static assets
│   ├── index.html                   # HTML template
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts              # Vite configuration
│   ├── tailwind.config.ts          # Tailwind CSS config
│   ├── eslint.config.js            # ESLint rules
│   └── pnpm-lock.yaml
│
└── README.md                        # This file
```

---

## 📦 Installation

### Prerequisites
- Node.js 18+ (with npm or pnpm)
- MongoDB (local or cloud - MongoDB Atlas)
- Git

### Step 1: Clone the repository
```bash
git clone <repository-url>
cd fullstack-jwt
```

### Step 2: Install Backend Dependencies
```bash
cd backend
pnpm install
# or npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ../frontend
pnpm install
# or npm install
```

---

## ⚙️ Configuration

### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
# or for local MongoDB
MONGODB_URI=mongodb://localhost:27017/jwt-auth

# JWT Secrets (use strong, random values)
ACCESS_TOKEN_SECRET=your_super_secret_access_token_key_12345
REFRESH_TOKEN_SECRET=your_super_secret_refresh_token_key_67890

# Token Expiry
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Frontend Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Or update the API URL in `src/api/axios.ts`:

```typescript
const API_URL = process.env.VITE_API_URL || 'http://localhost:5000/api';
```

---

## 🚀 Running the Project

### Development Mode

#### Terminal 1 - Start Backend Server
```bash
cd backend
pnpm run dev
# or npm run dev
```
The backend will run on `http://localhost:5000`

#### Terminal 2 - Start Frontend Dev Server
```bash
cd frontend
pnpm run dev
# or npm run dev
```
The frontend will run on `http://localhost:5173`

### Production Mode

#### Build Backend
```bash
cd backend
pnpm run build
```

#### Start Backend (Production)
```bash
pnpm start
```

#### Build Frontend
```bash
cd frontend
pnpm run build
```

#### Preview Frontend Build
```bash
pnpm preview
```

---

## 🔌 API Endpoints

### Health Check
- **GET** `/api/health`
  - Response: `{ status: "ok" }`

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "SecurePassword123!",
    "firstName": "John",
    "lastName": "Doe"
  }
  ```
- **Response**: 
  ```json
  {
    "accessToken": "jwt_token_here",
    "message": "User registered successfully"
  }
  ```

#### Login User
- **POST** `/api/auth/login`
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "SecurePassword123!"
  }
  ```
- **Response**:
  ```json
  {
    "accessToken": "jwt_token_here",
    "message": "Login successful"
  }
  ```
- **Cookies Set**: `refreshToken` (HTTP-only)

#### Refresh Access Token
- **GET** `/api/auth/refresh`
- **Cookies Required**: `refreshToken` (in HTTP-only cookie)
- **Response**:
  ```json
  {
    "accessToken": "new_jwt_token_here"
  }
  ```

#### Logout User
- **POST** `/api/auth/logout`
- **Headers**: `Authorization: Bearer <accessToken>`
- **Response**:
  ```json
  {
    "message": "Logout successful"
  }
  ```
- **Action**: Clears `refreshToken` cookie

### Protected Routes

#### Get User Profile
- **GET** `/api/protected/me`
- **Headers**: `Authorization: Bearer <accessToken>`
- **Response**:
  ```json
  {
    "message": "Protected data",
    "user": {
      "_id": "user_id",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  }
  ```

---

## 🔐 Authentication Flow

### Access Token & Refresh Token Pattern

```
┌─────────────────────────────────────────────────────────────┐
│ 1. User Login/Register                                      │
│    ├─ POST /api/auth/login                                  │
│    └─ Response: accessToken (in body) + refreshToken (cookie)
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. Store Access Token in Memory                             │
│    ├─ Frontend: Zustand store                               │
│    └─ Use in Authorization header for API calls             │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. Access Token Expires (15 minutes)                        │
│    ├─ Request to API returns 401 Unauthorized               │
│    └─ Trigger Refresh Token endpoint                        │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Refresh Token Exchange                                   │
│    ├─ GET /api/auth/refresh (with refreshToken cookie)     │
│    ├─ Backend verifies refresh token                        │
│    └─ Returns new accessToken                               │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. Continue Protected Route Access                          │
│    └─ Use new accessToken for subsequent requests           │
└─────────────────────────────────────────────────────────────┘
```

### JWT Token Structure
```
Header:  { alg: "HS256", typ: "JWT" }
Payload: { userId, email, iat, exp }
Signature: HMACSHA256(header + payload + secret)
```

---

## 📝 Scripts

### Backend Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `pnpm run dev` | Start development server with hot reload |
| `build` | `pnpm run build` | Compile TypeScript to JavaScript |
| `start` | `pnpm start` | Run production build |

### Frontend Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `pnpm run dev` | Start Vite dev server with HMR |
| `build` | `pnpm run build` | Build for production |
| `lint` | `pnpm run lint` | Run ESLint |
| `preview` | `pnpm preview` | Preview production build locally |

---

## 🌍 Environment Variables

### Backend (.env)

```
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# JWT Configuration
ACCESS_TOKEN_SECRET=<random_secret_key_for_access_token>
REFRESH_TOKEN_SECRET=<random_secret_key_for_refresh_token>
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env or .env.local)

```
VITE_API_URL=http://localhost:5000/api
```

---

## 🔒 Security Features

- ✅ **Password Hashing**: Bcrypt with salt rounds
- ✅ **JWT Secrets**: Cryptographically signed tokens
- ✅ **HTTP-Only Cookies**: Refresh tokens not accessible via JavaScript
- ✅ **CORS Protection**: Restricted origin configuration
- ✅ **Input Validation**: Zod schema validation on all routes
- ✅ **Error Handling**: Global middleware prevents information leakage
- ✅ **Token Expiry**: Short-lived access tokens for enhanced security

---

## 📚 Key Concepts

### JWT (JSON Web Tokens)
Self-contained tokens that carry user information and can be verified without server-side session storage.

### Refresh Token Rotation
- Short-lived access tokens (15 minutes)
- Long-lived refresh tokens (7 days) stored in HTTP-only cookies
- Automatic token refresh on each request if expired

### Middleware Stack
1. **CORS**: Handle cross-origin requests
2. **JSON/Cookie Parser**: Parse request bodies and cookies
3. **Auth Middleware**: Verify JWT tokens
4. **Validation Middleware**: Schema validation
5. **Error Handler**: Centralized error management

---

## 🐛 Troubleshooting

### Common Issues

**Issue**: `CORS error: No 'Access-Control-Allow-Origin' header`
- **Solution**: Ensure `CORS_ORIGIN` in `.env` matches frontend URL (http://localhost:5173)

**Issue**: `MongoDB connection refused`
- **Solution**: Check `MONGODB_URI` is correct and MongoDB server is running

**Issue**: `JWT token invalid or expired`
- **Solution**: Clear cookies and localStorage, login again

**Issue**: `Cannot find module error`
- **Solution**: Run `pnpm install` in respective directory

---

## 📖 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT.io](https://jwt.io/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zod Validation](https://zod.dev/)

---

## 📄 License

This project is licensed under the ISC License. See `backend/package.json` for details.

---

## 👤 Author

Created as a demonstration of modern fullstack authentication patterns.

---

**Last Updated**: February 2026
