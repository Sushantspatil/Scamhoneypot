require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function test() {
    console.log("Testing Gemini API...");
    console.log("API Key Present:", !!process.env.GEMINI_API_KEY);

    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const result = await model.generateContent("Hello, are you there?");
        const response = result.response.text();
        console.log("Success! Response:", response);
    } catch (error) {
        console.error("Detailed Error:", error);
    }
}

test();
