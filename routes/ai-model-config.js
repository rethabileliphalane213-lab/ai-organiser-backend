import "dotenv/config"
import { GoogleGenAI } from "@google/genai";

const ai=new GoogleGenai({
  apiKey:process.env.Gemini_API_Key
})

export default ai