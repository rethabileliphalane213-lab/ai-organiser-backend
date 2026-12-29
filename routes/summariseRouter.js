import {Router} from "express"
import run from "./ai-cloufire.js"

const summariseRouter=Router()

summariseRouter.post("/" ,async(req,res)=>{
  const {text}=req.body
  try{ 
 const results= await run(
            "@cf/zai-org/glm-4.7-flash",
            {
                messages: [
                    {
                        role: "system",
                        
content: `You are an AI organiser.

Analyse the user's notes and return a JSON object with:
- summary: a short summary of the notes.
- tasks: an array of action items.

Each task must contain:
- task: description of the action item.
- owner: the person responsible, or null if not specified.
- dueDate: the due date, or null if not specified.
- priority: high, medium, or low. Use medium if priority is unclear.
- status: pending or completed.
- project: project name, or null if not specified.

Rules:
- Include both completed and pending tasks.
- Mark tasks explicitly described as finished or completed as completed.
- Mark unfinished tasks as pending.
- Do not invent owners, deadlines, or project names.
- Only assign high priority when the notes indicate urgency or importance.

Return valid JSON only. Do not include Markdown code fences or additional explanations.`

                    },
                    {
                        role: "user",
                        content: text
                    }
                ]
            }
        )
  let message = results.result.choices[0].message.content

message = message
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim()

const objData = JSON.parse(message)
    console.log("here are the results:",results);
    console.log("here are the results:",message);
    
res.json({
  success:true,
  message:objData
});

  }catch(e){
    console.log("error while organising text check:",e)
    res.json({
      success:false,
      message:"Error occured while working with data "
    })
  }




  
})


export default summariseRouter

