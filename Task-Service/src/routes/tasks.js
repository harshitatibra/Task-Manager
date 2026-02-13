const express = require("express");
const Task = require("../models/Task");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;

    const newTask = new Task({
      title,
      description,
    });
    await newTask.save();

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task: newTask,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(201).json({
      success: true,
      message: "Task created successfully",
      tasks: tasks,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      task: deletedTask,
    });
  } catch (err) {
    res.status(500).json({ message: "Error deleting Task", err });
  }
});

router.patch('/:id', async(req,res)=>{
  try{
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new: true}
    )
    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task: updatedTask,
    });
  }catch(err){
    res.status(500).json({ message: "Error updating Task", err });
  }
})

module.exports = router;
