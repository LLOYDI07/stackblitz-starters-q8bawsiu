const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

// dataset
const students = [
  { id: 1, name: 'nig', yearLevel: 2 },
  { id: 3, name: 'nig2', yearLevel: 3 },
  { id: 2, name: 'nig3', yearLevel: 4 },
];

// GET students
app.get('/api/students', (req, res) => {
  res.json(students);
});

// ADD NEW STUDENT
app.post('/api/students', (req, res) => {
  // FIXED
  const { name, yearLevel } = req.body;

  const newStudent = {
    id: students.length + 1, // optional but good practice
    name,
    yearLevel,
  };

  students.push(newStudent);

  res.status(201).json({
    // FIXED
    message: 'Student Added Successfully',
    student: newStudent,
  });
});

// start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
