require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function test() {
    console.log("=== DEBUG START ===");
    const key = process.env.GEMINI_API_KEY || "";
    console.log(`Key length: ${key.length}`);
    console.log(`Key start: ${key.substring(0, 5)}...`);
    console.log(`Key end: ...${key.substring(key.length - 5)}`);
    console.log(`Key contains newline? ${key.includes('\n')}`);

    try {
        const genAI = new GoogleGenerativeAI(key);
        // Try specific newer model
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        console.log("Sending request to gemini-1.5-flash...");
        const result = await model.generateContent("Hello");
        console.log("Success:", result.response.text());
    } catch (error) {
        console.error("=== ERROR CAUGHT ===");
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("StatusText:", error.response.statusText);
        }
        console.error("Full Error:", JSON.stringify(error, null, 2));
        console.error("Stack:", error.stack);
    }
}

test();
