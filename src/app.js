const express = require('express');
const cors = require('cors');
const noteRoutes = require('./routes/note.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Notes API is running',
  });
});

// Notes routes
app.use('/api/notes', noteRoutes);

module.exports = app;