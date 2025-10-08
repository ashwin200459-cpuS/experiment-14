const Student = require('../models/Student');

// Create a new student
exports.createStudent = async (req, res) => {
  try {
    const { name, age, course } = req.body;
    const student = new Student({ name, age, course });
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    // Mongoose validation errors
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ errors: messages });
    }
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

// Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

// Get single student by id
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    // handle invalid ObjectId
    if (err.kind === 'ObjectId') return res.status(400).json({ error: 'Invalid student ID' });
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

// Update student by id
exports.updateStudent = async (req, res) => {
  try {
    const updates = req.body;
    const student = await Student.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ errors: messages });
    }
    if (err.kind === 'ObjectId') return res.status(400).json({ error: 'Invalid student ID' });
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

// Delete student by id
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    if (err.kind === 'ObjectId') return res.status(400).json({ error: 'Invalid student ID' });
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};
