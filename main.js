import express from "express"
const app=express()
import cors from "./routes/cors.js"
import ai from"./routes/ai-model-config.js"
import run from "./routes/ai-cloufire.js"
import summariseRouter from "./routes/summariseRouter.js"
import saveRouter from "./routes/saveRouter.js"
app.use(express.json())
app.use(cors)


app.use("/save",saveRouter)
app.use("/summarise",summariseRouter)
app.post("/", async (req, res) => {
    try {
        const results = await run(
            "@cf/zai-org/glm-4.7-flash",
            {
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
            }
        )

       res.json({
    message: results.result.choices[0].message.content
})

    } catch (e) {
        console.error(e)

        res.status(500).json({
            error: "Failed to connect"
        })
    }
})



const port=3000

app.listen(port,()=>{
    console.log("port is running on",port)
})