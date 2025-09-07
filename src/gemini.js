// //let apiKey = "AIzaSyCIJisrHzSNy8kuqQ4h4PQ9fqgAXwB7eUw"
// let apiKey="AIzaSyA7V-jDFM81WcEqx6roRXC70tjyFFr6t5g"
// //let apiKey="AIzaSyBGo1hDugAPFxdO-vhfaqiIb1VsjnP28JY"
// import {
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// }  from "@google/generative-ai";

// //require("dotenv").config(); // For .env file support


// const genAI = new GoogleGenerativeAI(apiKey);

// const model = genAI.getGenerativeModel({
//   model: "gemini-1.5-flash",
// });




// const generationConfig = {
//   temperature: 1,
//   topP: 0.95,
//   topK: 40,
//   maxOutputTokens: 20,
//   responseMimeType: "text/plain",
// };

// async function run(prompt) {
//   const chatSession = model.startChat({
//     generationConfig,
//     history: [

//     ],
//   });

//   const result = await chatSession.sendMessage(prompt);
//   return result.response.text(); 
  
// }
// export default run;

// gemini.js
const GEMINI_API_KEY = "AIzaSyA7V-jDFM81WcEqx6roRXC70tjyFFr6t5g"; // your real key

export default async function run(promptText) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0:generateContent?key=${GEMINI_API_KEY}`;

  const body = {
    contents: [
      {
        parts: [{ text: promptText }],
      },
    ],
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const result = await response.json();
    return result.candidates?.[0]?.content?.parts?.[0]?.text || "No response found";
  } catch (err) {
    console.error("Gemini API Error:", err);
    return "Error calling Gemini API";
  }
}

