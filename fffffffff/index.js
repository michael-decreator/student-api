const express = require("express")
const app = express()

const PORT = 3000

app.use(express.json());

let students =[]
let next =1;

app.post ('/api/students', (req, res) => {
    const { name, email, studentId, course, mealplan } = req.body;

    if (!name || !email || !studentId || !course || !mealplan) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    const newStudent = {
        id: next++,
        name,
        email,
        studentId,
        course,
        mealplan
    };
    students.push(newStudent);
    res.status(201).json({ message: "student registered successfully", student: newStudent });

});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})
