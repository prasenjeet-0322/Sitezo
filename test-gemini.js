const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({path: '.env.local'});
async function test() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const res = await model.generateContent('Return exactly: ```json\n{"theme_color":"#fff","pages":[]}\n```');
    console.log(res.response.text());
  } catch(e) {
    console.error(e);
  }
}
test();
