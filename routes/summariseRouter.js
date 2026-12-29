import {Router} from "express"
import run from "./ai-cloufire.js"

const summariseRouter=Router()

summariseRouter.post("/" ,async(req,res)=>{
  const {text}=req.body
 const results= await run(
            "@cf/zai-org/glm-4.7-flash",
            {
                messages: [
                    {
                        role: "system",
                        content: "return a short summary and a list of action items, with an owner and a due date where the text gives in json
them."
                    },
                    {
                        role: "user",
                        content: text
                    }
                ]
            }
        )





  
})


export default summariseRouter

