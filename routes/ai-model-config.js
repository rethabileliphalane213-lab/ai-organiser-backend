import "dotenv/config"
import { GoogleGenAI } from "@google/genai";

const ai=new GoogleGenAI ({
  apiKey:process.env.Gemini_API_Key
})

export default ai