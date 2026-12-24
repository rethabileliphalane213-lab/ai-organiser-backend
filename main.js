import express from "express"
const app=express()
import cors from "./routes/cors"

app.use(express.json())
app.use(cors)


const port=3000

app.listen(port,()=>{
    console.log("port is running on",port)
})