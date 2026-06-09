const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Render provides PORT automatically
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Check environment variables
console.log('PORT:', PORT);
console.log('DB_URL exists:', !!process.env.DB_URL);

// MongoDB Connection
mongoose.connect(process.env.DB_URL)
  .then(() => {
    console.log('✅ Database connected');
  })
  .catch((err) => {
    console.error('❌ Database connection error:', err);
  });

// Schema
const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  name: String
});

// Model
const User = mongoose.model('User', userSchema);

// Home Route
app.get('/', (req, res) => {
  console.log('GET / route hit');
  res.sendFile(__dirname + '/login.html');
});

// Register Route
app.post('/', async (req, res) => {
  try {
    const user = new User({
      name: req.body.Name,
      email: req.body.email,
      password: req.body.password
    });

    await user.save();

    console.log('User saved:', user.email);

    res.send('User saved successfully');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error saving user');
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});