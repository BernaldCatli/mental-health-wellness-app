import { fallbackMessages } from './fallbackMessages.js' // The './' means "in this same folder"

// ⚠️ Replace the text below with your actual key from console.groq.com
const API_KEY = "gskTHIS-IS-SECRE-TAPI-KEY" 

export async function getAiMessage(prompt) {
  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: "You are a supportive mental health companion." },
            { role: "user", content: prompt }
          ]
        })
      }
    )

    const result = await response.json()
    
    if (result.choices && result.choices[0]?.message?.content) {
      return result.choices[0].message.content
    }
    throw new Error("Invalid response")

  } catch (error) {
    console.warn("AI API failed, using fallback:", error)
    // Pick a random message from the fallback array
    return fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
  }
}