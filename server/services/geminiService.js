const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ============================================
// Generate AI Response
// ============================================

async function getGeminiResponse(message) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: message,
            },
          ],
        },
      ],
    });

    return result.response.text();
  } catch (error) {
    console.error("========== GEMINI ERROR ==========");
    console.error(error.message);
    console.error("==================================");

    // Quota exceeded
    if (error.status === 429) {
      return "⚠️ Gemini API quota exceeded. Please try again later.";
    }

    // Service unavailable
    if (error.status === 503) {
      return "⚠️ Gemini is temporarily busy. Please try again in a few seconds.";
    }

    // Invalid API key
    if (error.status === 400) {
      return "⚠️ Invalid Gemini API key.";
    }

    return "⚠️ Unable to get a response from Gemini.";
  }
}

module.exports = {
  getGeminiResponse,
};