# Quick Start Guide

## Prerequisites
- Node.js (v16+) installed
- MongoDB installed and running

## Step 1: Install MongoDB (if not installed)
- **Windows**: Download from https://www.mongodb.com/try/download/community
- **macOS**: `brew install mongodb-community`
- **Or use MongoDB Atlas** (cloud - no installation needed)

## Step 2: Setup Backend

```bash
cd backend
npm install
cp env.example .env
# Edit .env file with your MongoDB URI (default: mongodb://localhost:27017/sweetshop)
npm run dev
```

Backend will run on `http://localhost:3001`

## Step 3: Setup Frontend (in a new terminal)

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

## That's it! 🎉

Open your browser to: **http://localhost:3000**

## Create Admin User

After registering a user, make them admin in MongoDB:

```javascript
// Connect to MongoDB
mongosh sweetshop

// Update user to admin
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)
```

