const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect, requireAdmin } = require('../middleware/auth');

// @desc    Upload images to Cloudinary
// @route   POST /api/upload
router.post('/', protect, requireAdmin, upload.array('images', 5), (req, res) => {
    const images = req.files.map((file) => ({
        url: file.path,
        publicId: file.filename,
    }));
    res.json(images);
});

module.exports = router;
