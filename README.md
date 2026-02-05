# 🍯 Agentic Honey-Pot for Scam Detection

**An Autonomous AI System that detects scams, engages with scammers, and extracts intelligence.**

## 🚀 Features
- **🕵️‍♂️ Scam Detection**: Instantly analyzes messages for patterns (Lottery, Urgent, Bank requests).
- **🤖 Autonomous Agent**: "Ramesh" (AI Persona) chats with the scammer automatically to waste their time.
- **🧠 Intelligence Extraction**: Captures UPI IDs, Bank Account numbers, and Phone numbers from the conversation.
- **🛡️ Resilience**: Fallback logic ensures the system works even if the AI API is down.
- **💻 Web Dashboard**: A real-time interface to monitor the "baiting" in progress.

## 🛠️ Tech Stack
- **Backend**: Node.js, Express.js
- **AI**: Google Gemini 1.5 Flash (with Rule-based Fallback)
- **Frontend**: HTML5, CSS3, Vanilla JS

## 📦 Installation
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment:
   - Open `.env`
   - Add your Gemini API Key: `GEMINI_API_KEY=your_key_here`

## ▶️ Usage
1. **Start the Server**:
   ```bash
   node server.js
   ```
2. **Open the Dashboard**:
   Go to [http://localhost:3000](http://localhost:3000)
3. **Simulate a Scam**:
   Type a message like: *"You won a lottery! Send 500rs registration fee."*

## 🔮 Future Improvements
- Voice Support: To bait voice call scammers.
- Multi-Persona: Switch between "Ramesh" (Elderly) and "Priya" (College Student).
- Auto-Report: Automatically email the extracted details to actual Cyber Cell APIs.

---
*Built for the India AI Impact Buildathon.*
