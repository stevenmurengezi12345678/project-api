const express = require('express');
const app = express();
const port = 3000;

app.use (express.json());

let student = [
  { id: 1, name: 'Alice', age: 20 },
  { id: 2, name: 'Bob', age: 22 },
  { id: 3, name: 'Charlie', age: 21 }
]

app.get('/', (req, res) => {
  res.send('project intro');
});

//create  student
app.post('/student', (req, res) => {
  const newStudent = {
    id: student.length + 1,
    name: req.body.name,
    age: req.body.age
  }; 
  student.push(newStudent);
  res.status(201).json(newStudent);
});

//get all students
app.get('/student/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const selectedStudent = student.find(s => s.id === id);
  if (!selectedStudent) {
    return res.status(404).json({ error: 'Student not found' });
  }
  res.json(selectedStudent);
});

//update student
app.put('/student/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const studentIndex = student.findIndex(s => s.id === id);
  if (studentIndex === -1) {
    return res.status(404).json({ error: 'Student not found' });
  }
  student[studentIndex] = { id, name: req.body.name, age: req.body.age };
  res.json(student[studentIndex]);
});

//delete student
app.delete('/student/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const studentIndex = student.findIndex(s => s.id === id);
  if (studentIndex === -1) {
    return res.status(404).json({ error: 'Student not found' });
  }
  student.splice(studentIndex, 1);
  res.status(204).send();
});










app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});