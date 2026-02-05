const http = require('http');

const data = JSON.stringify({
    message: "Congratulations! You have won 1 Crore lottery. Please send your bank details and 500rs registration fee to upi id scammer@okicici to claim prize.",
    conversation_id: "test-session-001"
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/v1/engage',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    let responseData = '';

    res.on('data', (chunk) => {
        responseData += chunk;
    });

    res.on('end', () => {
        console.log('Status Code:', res.statusCode);
        console.log('Response Body:', JSON.parse(responseData));
    });
});

req.on('error', (error) => {
    console.error('Error:', error);
});

req.write(data);
req.end();
