const axios = require('axios');
const Monitor = require('../models/Monitor');

// Add new website to monitor
exports.addWebsite = async (req, res) => {
  try {
    const { url, username } = req.body;
    const newMonitor = new Monitor({ url, username });
    await newMonitor.save();
    res.json({ message: 'Website added successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all monitored websites
exports.getAllWebsites = async (req, res) => {
  try {
    const sites = await Monitor.find();
    res.json(sites);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a monitored website
exports.deleteWebsite = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedMonitor = await Monitor.findByIdAndDelete(id);
    if (!deletedMonitor) {
      return res.status(404).json({ error: 'Monitor not found' });
    }
    res.json({ message: 'Monitor deleted successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Toggle pause/unpause for a monitor
exports.togglePause = async (req, res) => {
  try {
    const { id } = req.params;
    const monitor = await Monitor.findById(id);
    if (!monitor) {
      return res.status(404).json({ error: 'Monitor not found' });
    }
    
    monitor.paused = !monitor.paused;
    await monitor.save();
    
    const action = monitor.paused ? 'paused' : 'resumed';
    res.json({ 
      message: `Monitor ${action} successfully!`,
      paused: monitor.paused 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Manual trigger for uptime check
exports.triggerUptimeCheck = async (req, res) => {
  try {
    const checkWebsiteStatus = require('../uptimeChecker');
    await checkWebsiteStatus();
    res.json({ message: 'Uptime check triggered successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};