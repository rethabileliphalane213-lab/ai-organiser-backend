import {Router} from "express"
import prisma from ",.db.js"
const saveRouter=Router()


import { Router } from "express";
import prisma from "../db.js";

const saveRouter = Router();

saveRouter.post("/", async (req, res) => {
  const data = req.body.data;

  try {
    const result = await prisma.organiser.create({
      data: {
        originalText: data.originalText,
        summary: data.summary,

        actionItems: {
          create: data.tasks.map(task => ({
            description: task.description,
            owner: task.owner,
            dueDate: task.dueDate,
            priority: task.priority
          }))
        }
      },
      include: {
        actionItems: true
      }
    });

    res.status(201).json({
      message:"data Saved succesfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to save organiser data"
    });
  }
});

export default saveRouter;



export default saveRouter