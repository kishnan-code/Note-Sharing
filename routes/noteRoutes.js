const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/upload', auth, upload, noteController.uploadNote);
router.get('/', noteController.getNotes);
router.get('/:id/download', noteController.downloadNote);
router.delete('/:id', auth, noteController.deleteNote);

module.exports = router;
