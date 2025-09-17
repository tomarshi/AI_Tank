const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Student = require('./models/Student');

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB Atlas connection (hardcoded)
mongoose.connect('mongodb+srv://shivamtomarcs2022_db_user:Shivam%40123@cluster0.w50m8p1.mongodb.net/ai_tank?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.post('/register', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(200).json({ message: 'Registration successful!' });
  } catch (err) {
    console.error('Error saving registration:', err);
    res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});