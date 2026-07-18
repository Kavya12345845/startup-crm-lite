import test from 'node:test';

const API_URL = 'http://localhost:5000/api';
let token = '';
let leadId = '';
const uniqueSuffix = Date.now();
const testUser = {
  name: 'Test User',
  email: `test${uniqueSuffix}@example.com`,
  password: 'password123'
};

const runTests = async () => {
  console.log('🚀 Starting API Automated Tests...\n');

  try {
    // 1. GET /api/health
    process.stdout.write('1. Testing GET /api/health... ');
    let res = await fetch(`${API_URL}/health`);
    let data = await res.json();
    if (res.ok && data.status === 'OK') console.log('✅ PASSED');
    else throw new Error(`Health check failed: ${JSON.stringify(data)}`);

    // 2. POST /api/auth/register
    process.stdout.write('2. Testing POST /api/auth/register... ');
    res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });
    data = await res.json();
    if (res.status === 201 && data.token) console.log('✅ PASSED');
    else throw new Error(`Register failed: ${JSON.stringify(data)}`);

    // 3. POST /api/auth/login
    process.stdout.write('3. Testing POST /api/auth/login... ');
    res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testUser.email, password: testUser.password })
    });
    data = await res.json();
    if (res.status === 200 && data.token) {
      token = data.token;
      console.log('✅ PASSED');
    } else {
      throw new Error(`Login failed: ${JSON.stringify(data)}`);
    }

    // 4. GET /api/auth/profile
    process.stdout.write('4. Testing GET /api/auth/profile... ');
    res = await fetch(`${API_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    data = await res.json();
    if (res.status === 200 && data.data._id) console.log('✅ PASSED');
    else throw new Error(`Profile failed: ${JSON.stringify(data)}`);

    // 5. POST /api/leads
    process.stdout.write('5. Testing POST /api/leads... ');
    const newLead = {
      name: 'Startup API Test',
      company: 'Testing Inc',
      email: 'lead@testing.com',
      status: 'New',
      source: 'Website'
    };
    res = await fetch(`${API_URL}/leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(newLead)
    });
    data = await res.json();
    if (res.status === 201 && data.data._id) {
      leadId = data.data._id;
      console.log('✅ PASSED');
    } else {
      throw new Error(`Create lead failed: ${JSON.stringify(data)}`);
    }

    // 6. GET /api/leads
    process.stdout.write('6. Testing GET /api/leads... ');
    res = await fetch(`${API_URL}/leads`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    data = await res.json();
    if (res.status === 200 && Array.isArray(data.data)) console.log('✅ PASSED');
    else throw new Error(`Get leads failed: ${JSON.stringify(data)}`);

    // 7. GET /api/leads/:id
    process.stdout.write('7. Testing GET /api/leads/:id... ');
    res = await fetch(`${API_URL}/leads/${leadId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    data = await res.json();
    if (res.status === 200 && data.data._id === leadId) console.log('✅ PASSED');
    else throw new Error(`Get single lead failed: ${JSON.stringify(data)}`);

    // 8. PUT /api/leads/:id
    process.stdout.write('8. Testing PUT /api/leads/:id... ');
    res = await fetch(`${API_URL}/leads/${leadId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ ...newLead, company: 'Updated Testing Inc' })
    });
    data = await res.json();
    if (res.status === 200 && data.data.company === 'Updated Testing Inc') console.log('✅ PASSED');
    else throw new Error(`Update lead failed: ${JSON.stringify(data)}`);

    // 9. PATCH /api/leads/:id/status
    process.stdout.write('9. Testing PATCH /api/leads/:id/status... ');
    res = await fetch(`${API_URL}/leads/${leadId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status: 'Won' })
    });
    data = await res.json();
    if (res.status === 200 && data.data.status === 'Won') console.log('✅ PASSED');
    else throw new Error(`Update lead status failed: ${JSON.stringify(data)}`);

    // 10. GET /api/leads/stats/summary
    process.stdout.write('10. Testing GET /api/leads/stats/summary... ');
    res = await fetch(`${API_URL}/leads/stats/summary`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    data = await res.json();
    if (res.status === 200 && typeof data.data.totalLeads === 'number') console.log('✅ PASSED');
    else throw new Error(`Get stats failed: ${JSON.stringify(data)}`);

    // 11. GET /api/leads?status=Won
    process.stdout.write('11. Testing GET /api/leads?status=Won... ');
    res = await fetch(`${API_URL}/leads?status=Won`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    data = await res.json();
    if (res.status === 200 && data.data.every(l => l.status === 'Won')) console.log('✅ PASSED');
    else throw new Error(`Get filtered leads failed: ${JSON.stringify(data)}`);

    // 12. DELETE /api/leads/:id
    process.stdout.write('12. Testing DELETE /api/leads/:id... ');
    res = await fetch(`${API_URL}/leads/${leadId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    data = await res.json();
    if (res.status === 200) console.log('✅ PASSED');
    else throw new Error(`Delete lead failed: ${JSON.stringify(data)}`);

    console.log('\n--- Testing Validation Errors ---');
    
    // Invalid email on register
    process.stdout.write('Validation: POST /api/auth/register (invalid email)... ');
    res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test', email: 'invalid', password: 'password123' })
    });
    if (res.status === 400) console.log('✅ PASSED (Got 400)');
    else throw new Error(`Failed to reject invalid email, got ${res.status}`);

    // Missing auth header
    process.stdout.write('Validation: GET /api/leads (missing token)... ');
    res = await fetch(`${API_URL}/leads`);
    if (res.status === 401) console.log('✅ PASSED (Got 401)');
    else throw new Error(`Failed to block unauthenticated request, got ${res.status}`);

    console.log('\n🎉 ALL TESTS PASSED SUCCESSFULLY! The API is working perfectly.');

  } catch (error) {
    console.error(`\n❌ TEST FAILED`);
    console.error(error.message);
  }
};

runTests();
