const cron = require('node-cron');
const axios = require('axios');
const Monitor = require('./models/Monitor');

// Function to check if HTTP status code indicates success
function isSuccessfulStatus(statusCode) {
  // Only 2xx status codes are considered successful
  return statusCode >= 200 && statusCode < 300;
}

// Function to get error message from different error types
function getErrorMessage(error) {
  if (error.response) {
    // Server responded with error status code
    return `HTTP ${error.response.status}: ${error.response.statusText || 'Error'}`;
  } else if (error.request) {
    // Request was made but no response received
    return 'No response received (network error)';
  } else if (error.code === 'ECONNABORTED') {
    // Request timeout
    return 'Request timeout';
  } else if (error.code === 'ENOTFOUND') {
    // DNS resolution failed - "This site can't be reached"
    return 'Site can\'t be reached (DNS error)';
  } else if (error.code === 'ECONNREFUSED') {
    // Connection refused - server is down or port blocked
    return 'Connection refused (server down)';
  } else if (error.code === 'ECONNRESET') {
    // Connection reset by server
    return 'Connection reset by server';
  } else if (error.code === 'ETIMEDOUT') {
    // Connection timed out
    return 'Connection timed out';
  } else if (error.code === 'EHOSTUNREACH') {
    // Host unreachable
    return 'Host unreachable';
  } else if (error.code === 'ENETUNREACH') {
    // Network unreachable
    return 'Network unreachable';
  } else {
    // Other errors - show the actual error message
    return error.message || 'Unknown error';
  }
}

// Function to check website status
async function checkWebsiteStatus() {
  try {
    // Only check monitors that are not paused
    const websites = await Monitor.find({ paused: { $ne: true } });
    
    console.log(`🔍 Checking ${websites.length} active monitors...`);

    for (const site of websites) {
      try {
        const startTime = Date.now();
        
        // Make HTTP request with timeout and follow redirects
        const response = await axios.get(site.url, { 
          timeout: 10000, // 10 second timeout
          maxRedirects: 5, // Follow up to 5 redirects
          validateStatus: function (status) {
            // Accept any status code (don't throw for 4xx/5xx)
            return true;
          }
        });
        
        const responseTime = Date.now() - startTime;
        
        // Check if status code indicates success (2xx range)
        if (isSuccessfulStatus(response.status)) {
          site.status = 'up';
          console.log(`✅ ${site.url} is UP (${response.status}) - ${responseTime}ms`);
        } else {
          site.status = 'down';
          console.log(`❌ ${site.url} is DOWN (${response.status} ${response.statusText || ''}) - ${responseTime}ms`);
        }
        
        site.lastChecked = new Date();
        await site.save();
        
      } catch (error) {
        // Handle all types of errors (network, timeout, DNS, etc.)
        const errorMessage = getErrorMessage(error);
        site.status = 'down';
        site.lastChecked = new Date();
        await site.save();
        
        console.log(`❌ ${site.url} is DOWN (${errorMessage})`);
      }
    }
    
    console.log(`✅ Uptime check completed at ${new Date().toLocaleTimeString()}`);
    
  } catch (error) {
    console.error('❌ Error during uptime check:', error.message);
  }
}

// Run every 2 minutes for more frequent monitoring
cron.schedule('*/2 * * * *', () => {
  console.log(`⏱ Starting uptime check at ${new Date().toLocaleTimeString()}...`);
  checkWebsiteStatus();
});

// Run initial check when server starts
console.log('🚀 Starting uptime monitor...');
checkWebsiteStatus();

module.exports = checkWebsiteStatus;
