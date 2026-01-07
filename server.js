const express = require('express');
const app = express();
const PORT = 3000;
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");



//middlewares
app.use(express.json());
app.use(requestLogger);

//READ
app.get("/tasks", (req, res) =>{
    fs.readFile("db.json", "utf-8", (err, data) =>{
        if(err){
            return res.status(500).json({message: "Failed to load data"});  
        }

        const tasks = data ? JSON.parse(data) : [];
        res.json(tasks);
    });
});

//CREATE
app.post("/tasks", (req, res) => {
    const { title, completed } = req.body;

    if (!title) {
        return res.status(400).json({ message: "Title is required" });
    }

    fs.readFile("db.json", "utf-8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Failed to read file" });
        }

        const tasks = JSON.parse(data);
        const {title, completed} = req.body;

        const newTask = {id: uuidv4(), title, completed};
        tasks.unshift(newTask);

    fs.writeFile("db.json", JSON.stringify(tasks, null, 2), (err) => {
        if(err){
            return res.status(500).json({message: "File write erroe"});
        }

        res.status(201).json({
            message: "Task created successfully",
            task:newTask
        });
      });
    });
});

//UPDATE
app.put("/tasks/:id", (req, res) => {

    const id = req.params.id;
    const {title, completed} = req.body;

    fs.readFile("db.json", "utf-8", (err, data) => {
        if(err){
            return res.status(500).json({message: "Failed to read data"})
        }

        const tasks = JSON.parse(data);

        const taskIndex = tasks.findIndex(task => task.id === id);

        if(taskIndex === -1){
            return res.status(404).json({ message: "Task not found" });
        }

        tasks[taskIndex] = { id: id, title, completed};

    fs.writeFile("db.json", JSON.stringify(tasks, null, 2), (err) => {
        if(err){
            return res.status(500).json({message: "Failed to update the task"})
        }

        res.json({
            message: "Task updated successfully",
            task: tasks[taskIndex]
        });
    });
    });
});

//DELETE
app.delete("/tasks/:id", (req, res) => {

    const id = req.params.id;

    fs.readFile("db.json", "utf-8", (err, data) => {
        if(err){
            return res.status(500).json({message: "Failed to read data"});
        }

        const tasks = JSON.parse(data);

        const taskExists = tasks.some(task => task.id === id);

        if(!taskExists){
            return res.status(404).json({message: "Task not found"});
        }

        const updateTasks = tasks.filter(task => task.id !== id);

        fs.writeFile("db.json", JSON.stringify(updateTasks, null, 2),
        (err) => {
            if(err){
            return res.status(500).json({message: "Failed to delete task"});
            }

            res.status(200).json({message: "Task deleted successfully"});
        })
    });

});


function requestLogger(req, res, next){
    const timestamp = new Date().toLocaleString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);

    next();
}

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


