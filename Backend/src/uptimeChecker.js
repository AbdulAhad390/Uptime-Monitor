const cron = require('node-cron');
const axios = require('axios');
const Monitor = require('./models/Monitor');

// Function to check website status
async function checkWebsiteStatus() {
  const websites = await Monitor.find();

  for (const site of websites) {
    try {
      const response = await axios.get(site.url, { timeout: 5000 });
      site.status = response.status === 200 ? 'up' : 'down';
      site.lastChecked = new Date();
      await site.save();
      console.log(`✅ ${site.url} is UP`);
    } catch (error) {
      site.status = 'down';
      site.lastChecked = new Date();
      await site.save();
      console.log(`❌ ${site.url} is DOWN`);
    }
  }
}

// Run every 5 minutes
cron.schedule('*/5 * * * *', () => {
  console.log('⏱ Checking website uptime...');
  checkWebsiteStatus();
});

module.exports = checkWebsiteStatus;
