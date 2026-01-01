# HopeCo Backend & Database System

## 🗄️ Database Architecture

**Type:** JSON File-Based Storage  
**Location:** `server/users.json`  
**Security:** Passwords hashed with bcrypt, JWT tokens for authentication

## 📦 User Data Storage

Each user record contains:
- `id` - Unique identifier
- `email` - User email (unique, used for login)
- `password` - Bcrypt hashed password
- `first_name` - User's first name
- `last_name` - User's last name
- `phone` - Phone number
- `role` - `'admin'` or `'user'`
- `created_at` - ISO timestamp
- `updated_at` - ISO timestamp

## 🔐 Authentication Flow

1. **Registration** → `/api/auth/register`
   - Creates new user with hashed password
   - Returns JWT token (7-day expiry)
   
2. **Login** → `/api/auth/login`
   - Validates credentials
   - Returns JWT token
   
3. **Token** → Stored in `localStorage` as `hopeco_token`
   - Sent in Authorization header: `Bearer <token>`
   - Automatically included in all API requests

## 🚀 Running the System

### Start Frontend (Vite):
```bash
npm run dev
```
Runs on: http://localhost:5174

### Start Backend (Express):
```bash
npm run server
```
Runs on: http://localhost:3000

### Start Both Simultaneously:
```bash
npm run dev:all
```

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Create new account |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Get current user |
| PUT | `/api/profile` | Yes | Update profile |
| PUT | `/api/profile/password` | Yes | Change password |
| GET | `/api/admin/users` | Admin | Get all users |
| GET | `/api/health` | No | Server health check |

## 🔑 Admin Credentials

**Email:** `abdulqawialganemi@gmail.com`  
**Password:** `admin@hopeco2025`  
**Role:** `admin`

> The admin user is automatically created when the server starts for the first time.

## 💾 Where Data is Stored

- **User Accounts**: `server/users.json`
- **JWT Tokens**: Client-side in `localStorage`
- **Session Data**: In-memory (tokens)

## 🔒 Security Features

✅ Password hashing with bcrypt (10 salt rounds)  
✅ JWT token authentication  
✅ Protected routes with middleware  
✅ Role-based access control  
✅ CORS enabled for frontend  
✅ Input validation  

⚠️ **Note:** For production, consider:
- Moving to PostgreSQL/MySQL
- Adding rate limiting
- Implementing refresh tokens
- Using HTTPS
- Adding email verification
- Storing JWT secret in secure environment variables
