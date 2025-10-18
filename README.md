# Uptime Monitor - Setup Instructions

## Features Implemented

✅ **Functional Navbar with Add Monitor Button**
- Clicking "Add Monitor" opens a modal

✅ **Add Monitor Modal**
- Contains form fields for URL and username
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
- API endpoints: GET /all, POST /add, DELETE /delete/:id, PATCH /toggle-pause/:id, POST /check-uptime
- Pause/unpause functionality with database persistence
- Advanced uptime checking with HTTP status code validation
- CORS enabled for frontend communication

✅ **Advanced Uptime Monitoring**
- Checks websites every 2 minutes automatically
- Detects 404, 500, and other HTTP error status codes as "DOWN"
- Only 2xx status codes considered as "UP"
- Handles network errors, timeouts, and DNS failures
- Skips paused monitors during checks
- Manual "Check Now" button for immediate status updates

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
2. **Fill the Form**: Enter a website URL and your username
3. **Save**: Click "Add Monitor" to save (you'll see a success toast)
4. **View Monitors**: Your monitors will appear as cards on the main screen
5. **Manage Monitors**: 
   - **Pause/Resume**: Click to pause monitoring (gray indicator) or resume
   - **Delete**: Click to remove a monitor (with confirmation)
   - **History**: Coming soon feature
6. **Check Status**: Click "🔍 Check Now" to manually trigger uptime checks
7. **Toast Notifications**: Get instant feedback for all actions

## Uptime Monitoring Details

The system now properly detects website issues:

- **✅ UP**: Only 2xx status codes (200, 201, 202, etc.)
- **❌ DOWN**: 4xx errors (404, 403, etc.), 5xx errors (500, 502, etc.)
- **❌ DOWN**: "This site can't be reached" errors (DNS failures)
- **❌ DOWN**: Network errors, timeouts, connection refused
- **❌ DOWN**: Server down, host unreachable, network unreachable
- **⏸️ PAUSED**: Monitors are skipped during checks

**Automatic Checks**: Every 2 minutes
**Manual Checks**: Click "Check Now" button anytime

## Testing Error Scenarios

You can test different error types by adding these URLs as monitors:

- `https://httpstat.us/404` - 404 Not Found
- `https://httpstat.us/500` - 500 Server Error  
- `https://nonexistent-domain-12345.com` - "Site can't be reached" (DNS error)
- `https://192.168.1.999:8080` - Connection refused
- `https://google.com` - Working site (should show UP)

Run the test script to see error handling:
```bash
cd backened
node test-errors.js
```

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
