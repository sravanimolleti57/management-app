const express = require("express");
const router = express.Router();

const Task = require("../models/Task");

// Get all tasks
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Add task
router.post("/add", async (req, res) => {
  const task = new Task(req.body);
  await task.save();

  res.json(task);
});

// Delete task
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);

  res.json("Task Deleted");
});

module.exports = router;