const mongoose = require('mongoose');

const monitorSchema = new mongoose.Schema({
  url: { type: String, required: true },
  status: { type: String, enum: ['up', 'down'], default: 'up' },
  lastChecked: { type: Date, default: Date.now },
  userEmail: { type: String, required: true },
  paused: { type: Boolean, default: false }
});

module.exports = mongoose.model('Monitor', monitorSchema);
