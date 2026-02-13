const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors");
const taskRoutes = require("./routes/tasks")
const app=express()

app.use(cors())
app.use(express.json())
app.use("/tasks", taskRoutes)

mongoose.connect("mongodb://mongodb:27017/taskDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));


app.listen(4000,()=>{
    console.log("Server running on port 4000")
})