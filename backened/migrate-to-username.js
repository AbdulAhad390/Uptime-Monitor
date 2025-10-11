// Migration script to update existing monitors from userEmail to username
// Run this script once to migrate existing data

const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Define the old schema temporarily
const OldMonitorSchema = new mongoose.Schema({
  url: String,
  status: String,
  lastChecked: Date,
  userEmail: String,
  paused: Boolean
});

const OldMonitor = mongoose.model('OldMonitor', OldMonitorSchema, 'monitors');

// Migration function
async function migrateData() {
  try {
    console.log('Starting migration...');
    
    // Get all monitors with userEmail
    const monitors = await OldMonitor.find({ userEmail: { $exists: true } });
    console.log(`Found ${monitors.length} monitors to migrate`);
    
    for (const monitor of monitors) {
      // Update the document to use username instead of userEmail
      await OldMonitor.updateOne(
        { _id: monitor._id },
        {
          $set: { username: monitor.userEmail },
          $unset: { userEmail: 1 }
        }
      );
      console.log(`Migrated monitor: ${monitor.url}`);
    }
    
    console.log('Migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

// Run migration
migrateData();
