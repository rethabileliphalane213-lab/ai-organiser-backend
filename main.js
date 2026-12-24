import express from "express"
const app=express()

app.use(express.json())


const port=3000

app.listen(port,()=>{
    console.log("port is running on",port)
})