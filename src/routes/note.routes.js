const express = require('express');

const {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
} = require('../controllers/note.controller');

const router = express.Router();

// Create note
router.post('/create', createNote);

// Get all notes
router.get('/get-all', getNotes);

// Get note by ID
router.get('/get/:id', getNoteById);

// Update note by ID
router.put('/update/:id', updateNote);

// Delete note by ID
router.delete('/delete/:id', deleteNote);

module.exports = router;