// 1. Only load dotenv if we are NOT running on GitHub Actions
if (!process.env.GITHUB_ACTIONS) {
    require('dotenv').config();
}

const axios = require('axios');

module.exports = async function() {
    // 2. Use the variable name consistently
    const GOOGLE_SHEET_URL = process.env.GOOGLE_SHEET_URL; 
    
    if (!GOOGLE_SHEET_URL) {
        console.warn("Warning: GOOGLE_SHEET_URL not found in environment.");
        return []; 
    }
    
    try {
        const response = await axios.get(GOOGLE_SHEET_URL);
        return csvToJSON(response.data);
    } catch (error) {
        console.error("Failed to fetch Google Sheet data:", error.message);
        return [];
    }
};

function csvToJSON(csv) {
    const lines = csv.split("\n");
    const result = [];
    const headers = lines[0].split(",");
    for (let i = 1; i < lines.length; i++) {
        let obj = {};
        let currentline = lines[i].split(",");
        if (currentline.length === headers.length) {
            headers.forEach((h, index) => {
                obj[h.trim()] = currentline[index]?.trim();
            });
            result.push(obj);
        }
    }
    return result;
}