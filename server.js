const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const FILE = "data.json";

// Read Data
function readData() {
    return JSON.parse(fs.readFileSync(FILE));
}

// Save Data
function saveData(data) {
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// Get All Tasks
app.get("/tasks", (req, res) => {
    const data = readData();
    res.json(data.tasks);
});

// Add Task
app.post("/tasks", (req, res) => {

    const data = readData();

    const task = {
        id: Date.now(),
        title: req.body.title,
        status: "Pending"
    };

    data.tasks.push(task);

    saveData(data);

    res.json({
        message: "Task Added"
    });

});

// Update Task Status
app.put("/tasks/:id", (req, res) => {

    const data = readData();

    const task = data.tasks.find(
        t => t.id == req.params.id
    );

    if (!task)
        return res.status(404).json({
            message: "Task Not Found"
        });

    task.status =
        task.status === "Pending"
            ? "Completed"
            : "Pending";

    saveData(data);

    res.json({
        message: "Task Updated"
    });

});

// Delete Task
app.delete("/tasks/:id", (req, res) => {

    const data = readData();

    data.tasks = data.tasks.filter(
        t => t.id != req.params.id
    );

    saveData(data);

    res.json({
        message: "Task Deleted"
    });

});

app.listen(PORT, () => {

    console.log(
        `Server Running : http://localhost:${PORT}`
    );

});