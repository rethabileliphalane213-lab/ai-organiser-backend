import "dotenv/config";
import express from "express";
import cors from "./routes/cors.js";
import saveRouter from "./routes/saveRouter.js";
import summariseRouter from "./routes/summariseRouter.js";

const app = express();

app.use(express.json());
app.use(cors);

app.use("/save", saveRouter);
app.use("/summarise", summariseRouter);

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

const port = 3000;

app.listen(port, () => {
  console.log("port is running on", port);
});
