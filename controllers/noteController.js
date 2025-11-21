const Note = require('../models/Note');
const path = require('path');
const fs = require('fs');

exports.uploadNote = async (req, res) => {
    if (req.user.role !== 'teacher') {
        return res.status(403).json({ msg: 'Not authorized to upload notes' });
    }

    if (!req.file) {
        return res.status(400).json({ msg: 'No file uploaded' });
    }

    const { title, description, subject, type } = req.body;

    try {
        const newNote = new Note({
            title,
            subject,
            type,
            description,
            filePath: req.file.path,
            uploadedBy: req.user.id
        });

        const note = await newNote.save();
        res.json(note);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getNotes = async (req, res) => {
    try {
        const notes = await Note.find().populate('uploadedBy', 'name');
        res.json(notes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.downloadNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({ msg: 'Note not found' });
        }

        // Construct absolute path
        const file = path.join(__dirname, '..', note.filePath);
        res.download(file);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.deleteNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({ msg: 'Note not found' });
        }

        // Check user
        console.log('Delete request - Note Uploader:', note.uploadedBy.toString(), 'Request User:', req.user.id);
        if (note.uploadedBy.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'User not authorized to delete this note' });
        }

        // Delete file from filesystem
        try {
            fs.unlinkSync(path.join(__dirname, '..', note.filePath));
        } catch (err) {
            console.error('Failed to delete file:', err);
        }

        await Note.deleteOne({ _id: req.params.id });

        res.json({ msg: 'Note removed' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Note not found' });
        }
        res.status(500).send('Server Error');
    }
};
