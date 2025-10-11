# Uptime Monitor - Setup Instructions

## Features Implemented

✅ **Functional Navbar with Add Monitor Button**
- Clicking "Add Monitor" opens a modal

✅ **Add Monitor Modal**
- Contains form fields for URL and email
- Save button functionality
- Form validation
- Loading states

✅ **Monitor Cards Display**
- Shows monitors from the main screen
- Real-time data from backend API
- Functional action buttons (Pause/Resume, History, Delete)
- Visual indicators for paused monitors

✅ **Toast Notifications**
- Success notifications for add/delete/pause actions
- Error notifications for failed operations
- Auto-dismissing with customizable duration
- Beautiful animated toast system

✅ **Backend Integration**
- Full CRUD operations for monitors
- API endpoints: GET /all, POST /add, DELETE /delete/:id, PATCH /toggle-pause/:id
- Pause/unpause functionality with database persistence
- CORS enabled for frontend communication

## How to Run

### Backend (Terminal 1)
```bash
cd backened
npm install
npm start
```
The backend will run on http://localhost:5000

### Frontend (Terminal 2)
```bash
cd Frontend
npm install
npm run dev
```
The frontend will run on http://localhost:5173 (or similar Vite port)

## Usage

1. **Add a Monitor**: Click the "Add Monitor" button in the navbar
2. **Fill the Form**: Enter a website URL and your email address
3. **Save**: Click "Add Monitor" to save (you'll see a success toast)
4. **View Monitors**: Your monitors will appear as cards on the main screen
5. **Manage Monitors**: 
   - **Pause/Resume**: Click to pause monitoring (gray indicator) or resume
   - **Delete**: Click to remove a monitor (with confirmation)
   - **History**: Coming soon feature
6. **Toast Notifications**: Get instant feedback for all actions

## Environment Setup

Make sure you have:
- Node.js installed
- MongoDB running (or MongoDB Atlas connection)
- Create a `.env` file in the `backened` folder with:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

## Features

- **Real-time Stats**: Dashboard shows total monitors, uptime percentage, and incidents
- **Status Indicators**: Visual status indicators (green for up, red for down)
- **Responsive Design**: Works on desktop and mobile
- **Error Handling**: Proper error messages and loading states
- **Form Validation**: URL and email validation
