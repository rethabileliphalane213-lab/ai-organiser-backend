import express from "express"
const app=express()
import cors from "./routes/cors.js"
import ai from"./routes/ai-model-config.js"
app.use(express.json())
app.use(cors)

import express from "express"
const app = express()
import cors from "./routes/cors.js"

app.use(express.json())
app.use(cors)

app.post("/", async (req, res) => {
    try {
        const response = await fetch(
            `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/zai-org/glm-4.7-flash`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    messages: [
                        {
                            role: "system",
                            content: "Reply with exactly: Cloudflare connection successful."
                        },
                        {
                            role: "user",
                            content: "Test the connection."
                        }
                    ]
                })
            }
        )

        const result = await response.json()

        console.log("Cloudflare response:", result)

        if (!response.ok) {
            return res.status(response.status).json({
                error: "Cloudflare request failed",
                details: result
            })
        }

        res.json(result)

    } catch (error) {
        console.error("Cloudflare error:", error)

        res.status(500).json({
            error: "Cloudflare request failed",
            details: error.message
        })
    }
})

const port = 3000

app.listen(port, () => {
    console.log("port is running on", port)
})


const port=3000

app.listen(port,()=>{
    console.log("port is running on",port)
})