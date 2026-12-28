import express from "express"
const app=express()
import cors from "./routes/cors.js"
import ai from"./routes/ai-model-config.js"
app.use(express.json())
app.use(cors)
app.post("/",async(req,res)=>{
 try {
        const response = await ai.models.generateContent({
           model: "gemini-4-hydrogen"",
            contents: "Reply with exactly: Gemini connection successful."
        });

        res.json({
            message: response.text
        });

    } catch (error) {
        console.error("Gemini error:", error.message);

        res.status(500).json({
            error: "Gemini request failed"
        });
    }
})

const port=3000

app.listen(port,()=>{
    console.log("port is running on",port)
})