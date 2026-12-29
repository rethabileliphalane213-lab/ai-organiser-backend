import {Router} from "express"
const saveRouter=Router()

saveRouter.post("/",(req,res)=>{
  console.log("heres your req body:",req.body)
})


export default saveRouter