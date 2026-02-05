
// Regex Patterns for Indian context
const PATTERNS = {
    // UPI: name@bank or number@bank
    upi: /[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}/g,

    // Phone: simple 10 digit check
    phone: /\b[6-9]\d{9}\b/g,

    // Bank Account: 9-18 digits usually
    bank_account: /\b\d{9,18}\b/g,

    // URL: http/https links
    url: /https?:\/\/[^\s]+/g,

    // Keywords indicating intent
    scam_keywords: /(otp|cvv|password|pin|lottery|winner|prize|urgent|block|suspend|kyc)/i
};

async function scanMessage(message) {
    const extracted = {
        upi_id: [],
        phone_numbers: [],
        bank_accounts: [],
        urls: [],
        scam_score: 0,
        scam_detected: false
    };

    if (!message) return extracted;

    // 1. Regex Extraction
    extracted.upi_id = message.match(PATTERNS.upi) || [];
    extracted.phone_numbers = message.match(PATTERNS.phone) || [];
    extracted.bank_accounts = message.match(PATTERNS.bank_account) || [];
    extracted.urls = message.match(PATTERNS.url) || [];

    // 2. Keyword Scoring
    if (PATTERNS.scam_keywords.test(message)) {
        extracted.scam_score += 50;
    }
    if (extracted.upi_id.length > 0) extracted.scam_score += 20;
    if (extracted.bank_accounts.length > 0) extracted.scam_score += 30;

    if (extracted.scam_score > 40) {
        extracted.scam_detected = true;
    }

    return extracted;
}

module.exports = { scanMessage };
