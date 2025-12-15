// const express = require('express');
// const router = express.Router();
// const { protect, admin } = require('../middleware/authMiddleware');
// const { createProduct, getProducts, getProduct, updateProduct, deleteProduct } = require('../controllers/productController');

// router.post('/', protect, admin, createProduct);
// router.get('/', getProducts);
// router.get('/:id', getProduct);
// router.put('/:id', protect, admin, updateProduct);
// router.delete('/:id', protect, admin, deleteProduct);

// module.exports = router;
import express from 'express';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { createProduct, getProducts, getProduct, updateProduct, deleteProduct } from '../controllers/productController.js';

const router = express.Router();

router.post('/', protect, adminOnly, createProduct);
router.get('/', getProducts);
router.get('/:id', getProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);
export default router;
