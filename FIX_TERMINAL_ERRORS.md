# Fix Terminal Errors - Step by Step Guide

## Step 1: Create Environment File
Create a `.env` file in the `backened` folder:

**Windows (Command Prompt):**
```cmd
cd backened
echo MONGO_URI=mongodb://localhost:27017/uptime-monitor > .env
echo PORT=5000 >> .env
```

**Windows (PowerShell):**
```powershell
cd backened
"MONGO_URI=mongodb://localhost:27017/uptime-monitor" | Out-File -FilePath .env -Encoding utf8
"PORT=5000" | Add-Content -Path .env
```

**Mac/Linux:**
```bash
cd backened
echo "MONGO_URI=mongodb://localhost:27017/uptime-monitor" > .env
echo "PORT=5000" >> .env
```

## Step 2: Install Dependencies
Make sure all dependencies are installed:

```bash
# Backend dependencies
cd backened
npm install

# Frontend dependencies
cd ../Frontend
npm install
```

## Step 3: Start MongoDB
Make sure MongoDB is running:

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Update the MONGO_URI in .env file with your Atlas connection string
- Example: `mongodb+srv://username:password@cluster.mongodb.net/uptime-monitor`

## Step 4: Migrate Existing Data (if needed)
If you have existing monitors with `userEmail` field, run the migration:

```bash
cd backened
node migrate-to-username.js
```

## Step 5: Start the Applications

**Terminal 1 (Backend):**
```bash
cd backened
npm start
```

**Terminal 2 (Frontend):**
```bash
cd Frontend
npm run dev
```

## Common Error Solutions

### Error: "Cannot find module 'dotenv'"
```bash
cd backened
npm install dotenv
```

### Error: "EADDRINUSE: address already in use"
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### Error: "MongoNetworkError"
- Check if MongoDB is running
- Verify the MONGO_URI in .env file
- Check firewall settings

### Error: "Schema validation failed"
- Run the migration script: `node migrate-to-username.js`
- Or clear the database and start fresh

## Test the Application
1. Open browser to `http://localhost:5173` (or the port shown in terminal)
2. Click "Add Monitor"
3. Enter a URL and username
4. Check if monitors appear correctly

If you're still getting errors, please share the exact error message!
