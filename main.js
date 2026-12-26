import express from "express"
const app=express()
import cors from "./routes/cors.js"

app.use(express.json())
app.use(cors)
app.post("/",(req,res)=>{
console.log(req.body)
    res.json({
        message:"Backend recieved you text"
    })
})

const port=3000

app.listen(port,()=>{
    console.log("port is running on",port)
})