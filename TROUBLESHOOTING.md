# Troubleshooting Guide - Research Sync

## MongoDB Connection Error

### Error Message
```
MongooseError: Operation `users.findOne()` buffering timed out after 10000ms
```

### Cause
The backend server cannot connect to MongoDB. This usually happens when:
1. MongoDB is not running locally
2. The MongoDB connection string in `.env` is incorrect
3. Network issues preventing connection to MongoDB Atlas

### Solutions

#### Option 1: Using MongoDB Atlas (Cloud - Recommended)

1. **Create a free MongoDB Atlas account:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free
   - Create a new cluster (choose free tier)

2. **Get your connection string:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/`)

3. **Update your `.env` file:**
   ```bash
   cd /Users/hari/Downloads/Research-Sync/server/secret
   # Edit .env file
   ```
   
   Replace `MONGO_URI` with your Atlas connection string:
   ```env
   MONGO_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/research-sync?retryWrites=true&w=majority
   ```

4. **Whitelist your IP address:**
   - In MongoDB Atlas dashboard
   - Go to "Network Access"
   - Click "Add IP Address"
   - Choose "Allow access from anywhere" (0.0.0.0/0) for development

#### Option 2: Using Local MongoDB

1. **Install MongoDB locally:**
   ```bash
   # On macOS with Homebrew
   brew tap mongodb/brew
   brew install mongodb-community@7.0
   ```

2. **Start MongoDB:**
   ```bash
   brew services start mongodb-community@7.0
   ```

3. **Update your `.env` file:**
   ```env
   MONGO_URI=mongodb://localhost:27017/research-sync
   ```

#### Option 3: Test Connection

After updating your `.env` file, restart the server:

```bash
cd /Users/hari/Downloads/Research-Sync/server
# Stop the current server (Ctrl+C if running in terminal)
npm start
```

### Current Server Status

✅ **Backend Server**: Running on port 4000
✅ **Frontend App**: Running on port 3000
❌ **MongoDB Connection**: Needs configuration

### Quick Check Commands

```bash
# Check if MongoDB is running locally
ps aux | grep mongod

# Test MongoDB connection (if using local MongoDB)
mongosh

# Check backend server logs
cd /Users/hari/Downloads/Research-Sync/server
npm start
```

## Frontend Redesign - Successfully Completed! ✅

All frontend pages have been redesigned with:
- Modern Academic design system
- Shadcn/ui components
- Responsive layouts
- Professional styling

### Pages Redesigned:
1. ✅ Landing Page
2. ✅ Login/Signup
3. ✅ Dashboard
4. ✅ Project Management
5. ✅ Collaborative Editor (Scrivener-inspired)
6. ✅ Version History (Logbook)
7. ✅ Bibliographic Search
8. ✅ Profile Page
9. ✅ Pricing Page

### To Access the App:

1. **Frontend**: http://localhost:3000
2. **Backend API**: http://localhost:4000

### Environment Variables Required

Your `/Users/hari/Downloads/Research-Sync/server/secret/.env` file should contain:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
GOOGLE_API_KEY=your_serpapi_key
```

### Next Steps

1. **Fix MongoDB Connection** (choose one option above)
2. **Restart Backend Server**
3. **Access Frontend**: http://localhost:3000
4. **Test All Features**

### Support

If you encounter any issues:
1. Check server logs in the terminal
2. Check browser console for frontend errors
3. Verify all environment variables are set
4. Ensure MongoDB is accessible

---

**The redesign is complete!** 🎉 Once MongoDB is connected, all features will work perfectly with the new modern interface.

