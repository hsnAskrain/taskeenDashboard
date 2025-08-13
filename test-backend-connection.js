#!/usr/bin/env node

// Simple script to test backend connection
// Run with: node test-backend-connection.js

const https = require('https');
const http = require('http');

const API_BASE_URL = 'http://192.168.0.100:3000';

const colors = {
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  reset: '\x1b[0m',
  bright: '\x1b[1m'
};

function log(message, color = 'white') {
  console.log(colors[color] + message + colors.reset);
}

function testEndpoint(endpoint) {
  return new Promise((resolve) => {
    const url = API_BASE_URL + endpoint;
    const isHttps = url.startsWith('https://');
    const client = isHttps ? https : http;
    
    const startTime = Date.now();
    
    log(`Testing: ${url}`, 'cyan');
    
    const req = client.get(url, (res) => {
      const duration = Date.now() - startTime;
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            const parsedData = JSON.parse(data);
            const dataLength = Array.isArray(parsedData) ? parsedData.length : 1;
            log(`✅ SUCCESS: ${endpoint} (${res.statusCode}) - ${dataLength} items - ${duration}ms`, 'green');
            resolve({ success: true, endpoint, statusCode: res.statusCode, dataLength, duration });
          } catch (e) {
            log(`✅ SUCCESS: ${endpoint} (${res.statusCode}) - Non-JSON response - ${duration}ms`, 'green');
            resolve({ success: true, endpoint, statusCode: res.statusCode, duration });
          }
        } else {
          log(`❌ FAILED: ${endpoint} (${res.statusCode}) - ${duration}ms`, 'red');
          resolve({ success: false, endpoint, statusCode: res.statusCode, duration });
        }
      });
    });
    
    req.on('error', (error) => {
      const duration = Date.now() - startTime;
      log(`❌ ERROR: ${endpoint} - ${error.message} - ${duration}ms`, 'red');
      resolve({ success: false, endpoint, error: error.message, duration });
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      log(`❌ TIMEOUT: ${endpoint} - Request timeout (5s)`, 'red');
      resolve({ success: false, endpoint, error: 'Timeout', duration: 5000 });
    });
  });
}

async function main() {
  log('🔧 Backend Connection Tester', 'bright');
  log('================================', 'blue');
  log(`Testing API at: ${API_BASE_URL}`, 'yellow');
  log('');
  
  const endpoints = [
    '/kinship',
    '/family',
    '/family-member',
    '/department',
    '/division',
    '/unit'
  ];
  
  const results = [];
  
  for (const endpoint of endpoints) {
    const result = await testEndpoint(endpoint);
    results.push(result);
    
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  log('');
  log('📊 SUMMARY', 'bright');
  log('===========', 'blue');
  
  const successful = results.filter(r => r.success).length;
  const total = results.length;
  
  if (successful === total) {
    log(`🎉 All tests passed! (${successful}/${total})`, 'green');
    log('Your backend is working correctly!', 'green');
    log('You can now create real families in the frontend.', 'green');
  } else {
    log(`⚠️  Some tests failed (${successful}/${total})`, 'yellow');
    log('');
    log('Failed endpoints:', 'red');
    results.filter(r => !r.success).forEach(result => {
      log(`  - ${result.endpoint}: ${result.error || result.statusCode}`, 'red');
    });
  }
  
  log('');
  log('💡 TROUBLESHOOTING TIPS:', 'bright');
  log('========================', 'blue');
  
  if (results.some(r => r.error && r.error.includes('ECONNREFUSED'))) {
    log('❌ Connection refused - Backend server is not running', 'red');
    log('   Solution: Ask your friend to start the backend server', 'yellow');
  }
  
  if (results.some(r => r.error && r.error.includes('ENOTFOUND'))) {
    log('❌ Host not found - IP address might be wrong', 'red');
    log('   Solution: Verify the IP address (192.168.0.100)', 'yellow');
  }
  
  if (results.some(r => r.error && r.error.includes('Timeout'))) {
    log('❌ Request timeout - Server too slow or blocked', 'red');
    log('   Solution: Check network connection and firewall', 'yellow');
  }
  
  if (results.some(r => r.statusCode === 404)) {
    log('❌ 404 Not Found - API endpoints might be different', 'red');
    log('   Solution: Ask your friend to confirm the endpoint paths', 'yellow');
  }
  
  log('');
  log('🔗 Next Steps:', 'cyan');
  if (successful === total) {
    log('1. Open your frontend app', 'white');
    log('2. Go to "اختبار الاتصال" in the sidebar', 'white');
    log('3. Run tests there to confirm frontend integration', 'white');
    log('4. Try creating a new family in "المنتسبين والعوائل"', 'white');
  } else {
    log('1. Share this output with your backend friend', 'white');
    log('2. Fix the failing endpoints', 'white');
    log('3. Run this test again', 'white');
  }
}

main().catch(console.error);