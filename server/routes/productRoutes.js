const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    addReview,
    getCategories,
} = require('../controllers/productController');
const { protect, requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/categories', getCategories);
router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/', protect, requireAdmin, upload.array('images', 5), createProduct);
router.put('/:id', protect, requireAdmin, upload.array('images', 5), updateProduct);
router.delete('/:id', protect, requireAdmin, deleteProduct);
router.post('/:id/reviews', protect, addReview);

module.exports = router;
