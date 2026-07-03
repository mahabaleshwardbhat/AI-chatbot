require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

async function test() {
  console.log("Key starts with:", process.env.GEMINI_API_KEY.substring(0, 5));

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  try {
    const result = await model.generateContent("Say hello");
    console.log(result.response.text());
  } catch (err) {
    console.error(err);
  }
}

test();