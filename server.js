const express = require('express');
const app = express();
const port = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Student data
const students = [
    { name: "Aman", marks: 80 },
    { name: "Riya", marks: 45 },
    { name: "John", marks: 60 }
];

// Function to determine result
function getResult(marks) {
    return marks >= 50 ? "Pass" : "Fail";
}

// Route to display the table
app.get('/', (req, res) => {
    // Add result to each student
    const studentsWithResults = students.map(student => ({
        ...student,
        result: getResult(student.marks)
    }));

    res.render('index', { students: studentsWithResults });
});

// Start the server
app.listen(port, () => {
    console.log(`Student table app running at http://localhost:${port}`);
});