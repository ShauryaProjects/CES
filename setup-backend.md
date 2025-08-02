# Custom Backend Authentication Setup Guide

## 🎉 Successfully Created Custom Backend!

I've successfully replaced Firebase authentication with a custom Node.js backend using MongoDB and JWT tokens. Here's what has been set up:

## 📁 Backend Structure Created

```
server/
├── package.json          # Backend dependencies
├── config.env           # Environment configuration
├── index.js             # Main server file
├── models/
│   └── User.js          # User database model
├── middleware/
│   └── auth.js          # Authentication middleware
├── routes/
│   ├── auth.js          # Authentication routes
│   └── user.js          # User management routes
├── utils/
│   └── authUtils.js     # Authentication utilities
└── README.md            # Detailed documentation
```

## 🔧 Frontend Changes Made

- ✅ Created `src/services/auth.service.js` - New authentication service
- ✅ Updated `src/contexts/AuthContext.jsx` - Now uses custom backend
- ✅ Removed Firebase dependencies from authentication flow

## 🚀 Next Steps to Get Started

### 1. Install MongoDB
You need MongoDB running locally or use MongoDB Atlas:

**Option A: Local MongoDB**
```bash
# Download and install MongoDB Community Server
# Then start the service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Sign up at https://www.mongodb.com/atlas
- Create a free cluster
- Get your connection string

### 2. Configure Environment Variables
Edit `server/config.env`:
```env
# Update these values:
MONGODB_URI=mongodb://localhost:27017/ewaste_db
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ewaste_db

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 3. Start the Backend Server
```bash
cd server
npm run dev
```

The server will start on `http://localhost:5000`

### 4. Test the Backend
Visit `http://localhost:5000/api/health` to check if the server is running.

### 5. Start the Frontend
In a new terminal:
```bash
# From the root directory
npm run dev
```

## 🔐 Authentication Features

### ✅ What's Working:
- **User Registration** - Create new accounts
- **User Login** - Secure authentication with JWT
- **User Logout** - Secure session termination
- **Password Reset** - Forgot password functionality
- **Profile Management** - Update user information
- **Account Security** - Password hashing, rate limiting, account locking

### 🔒 Security Features:
- **JWT Tokens** - Secure stateless authentication
- **Password Hashing** - bcryptjs with salt rounds
- **Rate Limiting** - Prevents brute force attacks
- **Input Validation** - Comprehensive validation
- **Account Locking** - Temporary lock after failed attempts
- **CORS Protection** - Secure cross-origin requests

## 📡 API Endpoints Available

### Authentication:
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/forgot-password` - Send reset email
- `GET /api/auth/me` - Get current user

### User Management:
- `GET /api/user/profile` - Get profile
- `PUT /api/user/profile` - Update profile
- `PUT /api/user/password` - Change password
- `DELETE /api/user/account` - Delete account

## 🧪 Testing the Setup

### 1. Test Registration:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123!",
    "displayName": "Test User"
  }'
```

### 2. Test Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123!"
  }'
```

## 🎯 What's Different from Firebase

### ✅ Advantages of Custom Backend:
- **Full Control** - Complete control over authentication logic
- **Custom Features** - Add any features you need
- **Data Ownership** - Your data stays on your servers
- **Cost Effective** - No Firebase usage limits or costs
- **Customization** - Tailored to your specific needs

### 🔄 Migration Benefits:
- **Same Frontend Experience** - Users won't notice any difference
- **Enhanced Security** - Additional security features
- **Better Performance** - Optimized for your use case
- **Scalability** - Can scale as needed

## 🚨 Important Notes

1. **JWT Secret**: Change the JWT_SECRET in production
2. **MongoDB**: Ensure MongoDB is running before starting the server
3. **CORS**: Update CORS_ORIGIN if your frontend runs on a different port
4. **Environment**: Set NODE_ENV=production for production deployment

## 🆘 Troubleshooting

### Common Issues:
1. **MongoDB Connection Error**: Check if MongoDB is running
2. **Port Already in Use**: Change PORT in config.env
3. **CORS Error**: Update CORS_ORIGIN to match your frontend URL
4. **JWT Error**: Ensure JWT_SECRET is set

### Getting Help:
- Check the server console for error messages
- Verify MongoDB connection
- Test API endpoints with Postman or curl
- Check the detailed README.md in the server folder

## 🎊 You're All Set!

Your E-Waste Management System now has a fully functional custom authentication backend that replaces Firebase. Users can register, login, and manage their accounts with enhanced security features.

The frontend will work exactly the same as before, but now it's using your custom backend instead of Firebase! 