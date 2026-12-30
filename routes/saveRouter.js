import { Router } from "express";
import prisma from "./db.js";

const saveRouter = Router();

saveRouter.post("/", async (req, res) => {
  const data = req.body.data;

  try {
    const organiser = await prisma.orm.public.Organiser.create({
      summary: data.summary,
    });

    if (Array.isArray(data.tasks) && data.tasks.length > 0) {
      await Promise.all(
        data.tasks.map((task) =>
          prisma.orm.public.ActionItem.create({
            task: task.task,
            owner: task.owner ?? null,
            dueDate: task.dueDate ?? null,
            priority: task.priority ?? null,
            project: task.project ?? null,
            status: task.status ?? "pending",
            organiserId: organiser.id,
          })
        )
      );
    }

    res.status(201).json({
      message: "data Saved succesfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to save organiser data",
    });
  }
});



saveRouter.get("/", async (req, res) => {
  try {
    const organisers = await prisma.orm.public.Organiser.include("actionItems").all();

    res.json({data:organisers,
             message:"You can review old tasks"
             });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to load organiser data"
    });
  }
});


export default saveRouter;
