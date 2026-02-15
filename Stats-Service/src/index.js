const express = require('express');
const axios = require('axios');
const app=express()


app.get('/stats',async(req,res)=>{
    try{
        const response = await axios.get('http://task-service:4000/tasks')
        const tasks = response.data.tasks
        const total = tasks.length
        const completed = tasks.filter(task => task.status === "completed").length;
        const pending = tasks.filter(task => task.status === "pending").length
        
        res.json({total,completed,pending});
    }catch(err){
        res.status(500).json({message: "Error fetching tasks"})
    }
})

app.listen(5000, ()=>{
    console.log("Stats service running on port 5000")
})