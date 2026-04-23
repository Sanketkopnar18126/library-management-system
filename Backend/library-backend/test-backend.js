import axios from 'axios';

const API_URL = 'http://localhost:5001';

async function testBackend() {
  try {
    console.log('Testing backend connection...');
    
    // Test 1: Health check (should fail because /health doesn't exist, but we'll see if server responds)
    try {
      const health = await axios.get(`${API_URL}/health`);
      console.log('Server is up:', health.status);
    } catch (e: any) {
      if (e.code === 'ECONNREFUSED') {
        console.error('❌ Backend is NOT running on port 5000');
        console.error('Please start the backend with: npm run dev');
        return;
      } else {
        console.log('✓ Server responded (404 expected for /health endpoint)');
      }
    }

    // Test 2: Get books without auth (should return 401)
    const booksResponse = await axios.get(`${API_URL}/books`);
    console.log('Books (no auth):', booksResponse.status, booksResponse.data);
    
  } catch (error: any) {
    if (error.response) {
      console.log('Response status:', error.response.status);
      console.log('Response data:', error.response.data);
    } else if (error.request) {
      console.error('❌ No response received - Is backend running?');
      console.error('Error:', error.message);
    } else {
      console.error('Error:', error.message);
    }
  }
}

testBackend();
