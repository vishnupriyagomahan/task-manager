import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

/* Get all tasks */
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

/* Add task */
router.post("/", async (req, res) => {
  const { title } = req.body;

  const newTask = new Task({ title });
  await newTask.save();

  res.json(newTask);
});

/* Delete task */
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task Deleted" });
});

export default router;