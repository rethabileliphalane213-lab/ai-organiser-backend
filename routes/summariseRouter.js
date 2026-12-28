import {Router} from "express"

const summariseRouter=Router()

summariseRouter.post("/" ,async(req,res)=>{
  const {text}=req.body
  console.log("text is:",text)
})


export default summariseRouter

