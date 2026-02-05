const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const agent = require('./agent');
const intelligence = require('./intelligence');

const app = express();
const PORT = process.env.PORT || 3000;
const SUBMISSION_API_KEY = process.env.SUBMISSION_API_KEY || "hackathon-secret-key";

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // Serve frontend files

// Authentication Middleware
const authenticate = (req, res, next) => {
    // Check header x-api-key OR query param key
    const apiKey = req.headers['x-api-key'] || req.query.key;

    // Allow public access for localhost (web demo) but require key for external API
    if (req.hostname === 'localhost' || req.hostname === '127.0.0.1') return next();

    // If strictly checking for submission (even locally if desired, but looser for demo)
    // For the hackathon, we enforce it if it's not the web UI accessing it.
    if (!apiKey || apiKey !== SUBMISSION_API_KEY) {
        return res.status(401).json({ error: "Unauthorized: Invalid API Key" });
    }
    next();
};

// Main Chat Endpoint
app.post('/api/v1/engage', authenticate, async (req, res) => {
    const startTime = Date.now();
    try {
        const { message, conversation_id } = req.body;

        if (!message) {
            return res.status(400).json({ error: "Message is required" });
        }

        console.log(`[Debug] Full Body: ${JSON.stringify(req.body)}`);

        // Handle case where message might be an object or number
        let inputMessage;
        if (typeof message === 'object') {
            inputMessage = JSON.stringify(message);
        } else {
            inputMessage = String(message);
        }

        console.log(`[Input] Scammer: ${inputMessage}`);

        // 1. Generate Response from AI Agent
        const agentResponse = await agent.generateResponse(inputMessage, conversation_id);

        // 2. Extract Intelligence (Check for UPI, Bank, etc in BOTH messages)
        const extractedData = await intelligence.scanMessage(inputMessage);

        // 3. Calculate Metrics
        const responseLists = agent.getHistory(conversation_id);
        const turnCount = responseLists ? Math.ceil(responseLists.length / 2) : 1;

        // Response structure aligned with "Expected Output"
        const responsePayload = {
            session_id: conversation_id,
            scam_detection_status: extractedData.scam_detected ? "detected" : "monitoring",
            agent_reply: agentResponse,  // Official Requirement: Agent Handoff
            extracted_intelligence: extractedData,
            metrics: {
                turns: turnCount,
                confidence_score: extractedData.scam_score,
                response_time_ms: Date.now() - startTime
            }
        };

        console.log(`[Output] Agent: ${agentResponse}`);
        console.log(`[Intel] ${JSON.stringify(extractedData)}`);

        res.json(responsePayload);

    } catch (error) {
        console.error("Error processing request:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
