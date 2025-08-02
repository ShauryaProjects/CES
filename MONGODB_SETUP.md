# MongoDB Setup Guide

## 🚨 "Failed to Fetch" Error Solution

The "failed to fetch" error occurs because the backend server can't connect to MongoDB. Here are the solutions:

## 🎯 Quick Fix: Use MongoDB Atlas (Recommended)

**MongoDB Atlas is a free cloud database - no local installation needed!**

### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Click "Try Free" and create an account
3. Create a new cluster (choose the free tier)

### Step 2: Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string

### Step 3: Update Environment Variables
Edit `server/config.env`:
```env
# Replace the MONGODB_URI with your Atlas connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ewaste_db?retryWrites=true&w=majority
```

**Replace:**
- `username` with your Atlas username
- `password` with your Atlas password
- `cluster.mongodb.net` with your actual cluster URL

### Step 4: Restart Server
```bash
cd server
npm run dev
```

## 🔧 Alternative: Local MongoDB Installation

### Option A: Windows Installation

1. **Download MongoDB Community Server:**
   - Go to [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Download the Windows MSI installer
   - Run the installer and follow the setup wizard

2. **Start MongoDB Service:**
   ```bash
   # Open Command Prompt as Administrator
   net start MongoDB
   ```

3. **Or start manually:**
   ```bash
   # Navigate to MongoDB bin directory (usually C:\Program Files\MongoDB\Server\6.0\bin)
   mongod
   ```

### Option B: Using Docker (Easiest)

1. **Install Docker Desktop:**
   - Download from [Docker Desktop](https://www.docker.com/products/docker-desktop)

2. **Run MongoDB Container:**
   ```bash
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

3. **Start the container:**
   ```bash
   docker start mongodb
   ```

## 🧪 Testing the Connection

### 1. Check Server Status
Visit: `http://localhost:5000/api/health`

You should see:
```json
{
  "status": "success",
  "message": "E-Waste Backend is running",
  "mongodb": "connected"
}
```

### 2. Test Registration API
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123!",
    "displayName": "Test User"
  }'
```

## 🚨 Troubleshooting

### Common Issues:

1. **"MongoDB connection error"**
   - MongoDB is not running
   - Wrong connection string
   - Network issues

2. **"Port 27017 already in use"**
   - Another MongoDB instance is running
   - Stop other instances: `net stop MongoDB`

3. **"Authentication failed"**
   - Wrong username/password in Atlas
   - Check your Atlas credentials

4. **"Network timeout"**
   - Check internet connection
   - Verify Atlas IP whitelist (add 0.0.0.0/0 for testing)

### Debug Steps:

1. **Check server logs:**
   ```bash
   cd server
   npm run dev
   ```

2. **Test MongoDB connection:**
   ```bash
   # If using local MongoDB
   mongo
   # or
   mongosh
   ```

3. **Check if port 5000 is available:**
   ```bash
   netstat -an | findstr :5000
   ```

## 🎯 Recommended Solution

**Use MongoDB Atlas** - it's:
- ✅ Free for development
- ✅ No local installation needed
- ✅ Always available
- ✅ Easy to set up
- ✅ Production-ready

## 📞 Need Help?

1. Check the server console for error messages
2. Verify your connection string
3. Test the health endpoint: `http://localhost:5000/api/health`
4. Make sure both frontend and backend are running

## 🚀 Quick Start with Atlas

1. **Sign up for MongoDB Atlas** (free)
2. **Create a cluster** (free tier)
3. **Get connection string** from Atlas dashboard
4. **Update `server/config.env`** with the connection string
5. **Restart server**: `npm run dev`
6. **Test**: Visit `http://localhost:5000/api/health`

That's it! Your backend will now connect to the cloud database and registration should work. 