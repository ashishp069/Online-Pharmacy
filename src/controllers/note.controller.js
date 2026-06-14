const Note = require('../models/note.model');

const createNote = async (req, res) => {
  const { title, content, category, isPinned } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      success: false,
      message: 'Title and content are required',
    });
  }

  const note = await Note.create({
    title,
    content,
    category,
    isPinned,
  });

  res.status(201).json({
    success: true,
    message: 'Note created successfully',
    data: note,
  });
};

const getNotes = async (req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: notes.length,
    data: notes,
  });
};

const getNoteById = async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return res.status(404).json({
      success: false,
      message: 'Note not found',
    });
  }

  res.status(200).json({
    success: true,
    data: note,
  });
};

const updateNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!note) {
    return res.status(404).json({
      success: false,
      message: 'Note not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Note updated successfully',
    data: note,
  });
};

const deleteNote = async (req, res) => {
  const note = await Note.findByIdAndDelete(req.params.id);

  
  if (!note) {
    return res.status(404).json({
      success: false,
      message: 'Note not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Note deleted successfully',
  });
};

module.exports = {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
};