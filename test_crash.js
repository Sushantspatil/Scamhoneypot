const http = require('http');

// Sending a NUMBER as message to trigger the crash
const data = JSON.stringify({
    message: 12345,
    conversation_id: "test-crash-num"
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/v1/engage',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'hackathon-secret-key',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    let responseBody = '';
    console.log(`Status Code: ${res.statusCode}`);
    res.on('data', (chunk) => { responseBody += chunk; });
    res.on('end', () => {
        console.log('Response:', responseBody);
    });
});

req.on('error', (error) => { console.error(error); });
req.write(data);
req.end();
