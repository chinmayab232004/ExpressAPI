const express = require("express");
const app = express();

// Middleware
app.use(express.json());

app.use((req, res, next) => {
    console.log("Request received:", req.method);
    next();
});

// Sample student data
let students = [
    { id: 1, name: "Rahul", age: 21 },
    { id: 2, name: "Sonia", age: 22 }
];

// GET - Display all students
app.get("/students", (req, res) => {
    res.json(students);
});

// POST - Add new student
app.post("/students", (req, res) => {
    students.push(req.body);
    res.send("Student added successfully");
});

// PUT - Update student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (student) {
        student.name = req.body.name;
        student.age = req.body.age;
        res.send("Student updated successfully");
    } else {
        res.status(404).send("Student not found");
    }
});

// DELETE - Delete student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    students = students.filter(s => s.id !== id);

    res.send("Student deleted successfully");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
