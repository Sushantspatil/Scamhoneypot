// Native http module used below
// If node < 18, we might need axios or http. Let's use http to be safe or assuming node 18+ for global fetch.
// Actually, checking package.json, it has dependencies but not node-fetch. 
// However, newer Node has fetch. I'll use standard http to be dependency-free for the test script.

const http = require('http');

const data = JSON.stringify({
    message: "You won a lottery! Send 500rs",
    conversation_id: "test-session-123"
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

    res.on('data', (chunk) => {
        responseBody += chunk;
    });

    res.on('end', () => {
        try {
            const json = JSON.parse(responseBody);
            console.log('Response:', JSON.stringify(json, null, 2));
        } catch (e) {
            console.log('Raw Response:', responseBody);
        }
    });
});

req.on('error', (error) => {
    console.error(error);
});

req.write(data);
req.end();
