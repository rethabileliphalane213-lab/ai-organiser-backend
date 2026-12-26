import "dotenv/config"
import {GoogleGenai} from "@google/genai";

const ai=new GoogleGenai({
  apiKey:process.env.Gemini_API_Key
})

export default ai