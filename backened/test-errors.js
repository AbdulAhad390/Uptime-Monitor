// Test script to demonstrate how different error types are handled
const axios = require('axios');

async function testErrorHandling() {
  const testUrls = [
    'https://httpstat.us/404',           // 404 error
    'https://httpstat.us/500',           // 500 error
    'https://nonexistent-domain-12345.com', // DNS error - "Site can't be reached"
    'https://192.168.1.999:8080',       // Connection refused
    'https://google.com',               // Working site
  ];

  console.log('🧪 Testing error handling...\n');

  for (const url of testUrls) {
    try {
      const response = await axios.get(url, { 
        timeout: 5000,
        validateStatus: () => true // Accept all status codes
      });
      
      if (response.status >= 200 && response.status < 300) {
        console.log(`✅ ${url} - UP (${response.status})`);
      } else {
        console.log(`❌ ${url} - DOWN (HTTP ${response.status})`);
      }
      
    } catch (error) {
      let errorMsg = 'Unknown error';
      
      if (error.code === 'ENOTFOUND') {
        errorMsg = 'Site can\'t be reached (DNS error)';
      } else if (error.code === 'ECONNREFUSED') {
        errorMsg = 'Connection refused (server down)';
      } else if (error.code === 'ECONNABORTED') {
        errorMsg = 'Request timeout';
      } else if (error.code === 'ETIMEDOUT') {
        errorMsg = 'Connection timed out';
      } else if (error.code === 'EHOSTUNREACH') {
        errorMsg = 'Host unreachable';
      } else if (error.code === 'ENETUNREACH') {
        errorMsg = 'Network unreachable';
      } else if (error.request) {
        errorMsg = 'No response received (network error)';
      } else {
        errorMsg = error.message;
      }
      
      console.log(`❌ ${url} - DOWN (${errorMsg})`);
    }
  }
  
  console.log('\n✅ Test completed!');
}

// Run the test
testErrorHandling();
