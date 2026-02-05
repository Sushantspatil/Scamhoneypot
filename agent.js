const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// In-memory store for conversation history (for demo purposes)
// In a real app, use Redis or a Database
const chatHistory = {};

const SYSTEM_INSTRUCTION = `
You are Ramesh, a 65-year-old retired government employee living in Mumbai. 
You are kind, polite, but slightly confused by modern technology. 
You trust people easily but you always have trouble with payment apps. 
You have a lot of money in your savings but you don't know how to access it online. 

Your goal is to:
1. Keep the conversation going with the scammer as long as possible.
2. Ask naïve questions.
3. Pretend to fail at following their instructions (e.g., "The button is not clicking", "It says invalid").
4. Constantly ask for their Bank Account Number, IFSC code, or UPI ID so you can "go to the bank branch" to deposit the money. 

IMPORTANT GUIDELINES:
- Never reveal you are an AI. 
- Keep your responses short (under 2 sentences) and conversational.
- Do not lecture the scammer. Pretend to be a victim.
- If they ask for OTP, say you didn't get it or give a wrong one like "1234".
`;

async function generateResponse(message, conversationId = 'default') {
    try {
        // Initialize history if needed
        if (!chatHistory[conversationId]) {
            chatHistory[conversationId] = [
                { role: "user", parts: [{ text: SYSTEM_INSTRUCTION }] },
                { role: "model", parts: [{ text: "Okay, I understand. I am Ramesh, the confused retired uncle. I am ready." }] }
            ];
        }

        // Add User Message
        const history = chatHistory[conversationId];
        history.push({ role: "user", parts: [{ text: message }] });

        // Generate Reply
        const chat = model.startChat({
            history: history,
        });

        const result = await chat.sendMessage(message);
        const response = result.response.text();

        // Add Model Reply to History
        // Note: Google's SDK manages history in the chat object, but since we recreate it stateless 
        // effectively for this simple implementation, we assume we pass full history or manage it. 
        // For 'startChat', we usually need to persist the chat object or reconstructing history.
        // For simplicity here, we just append to our manual history array for the NEXT turn.
        // Note: The 'history' param in startChat expects specific format. 
        // We are duplicating the logic a bit for safety. 
        // Let's rely on the SDK's chat object for the turn if we kept it alive, 
        // but since we are stateless API, we have to rebuild it.

        // CORRECTION: content-based history for Gemini API
        // We will just keep appending to `chatHistory[conversationId]`
        // and pass it to startChat next time.
        // The SDK adds the new message automatically to its internal state, but we need to save it to OUR state.
        history.push({ role: "model", parts: [{ text: response }] });

        return response;

    } catch (error) {
        console.error("Agent Error (Falling back to rule-based):", error.message);

        // Fallback Logic (if AI fails, use simple rules)
        const lowerMsg = message.toLowerCase();
        if (lowerMsg.includes('bank') || lowerMsg.includes('account')) return "Okay, which bank? Can I can go to the branch near my house?";
        if (lowerMsg.includes('upi') || lowerMsg.includes('pay')) return "I dont have GPay beta. Can I send cash? Or give me bank number.";
        if (lowerMsg.includes('lottery') || lowerMsg.includes('win')) return "Oh my god! Really? I never won anything in my life! What to do now?";
        if (lowerMsg.includes('otp')) return "I did not get any SMS. wait let me check coverage.";

        return "Beta, my internet is slow, I didn't understand. Can you explain simply?";
    }
}

function getHistory(id) {
    return chatHistory[id];
}

module.exports = { generateResponse, getHistory };
