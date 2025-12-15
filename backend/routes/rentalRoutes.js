// const express = require('express');
// const router = express.Router();
// const { protect, admin } = require('../middleware/authMiddleware');
// const upload = require('../middleware/uploadMiddleware');
// const { createRental, getRentals, getRental, updateRental, deleteRental } = require('../controllers/rentalController');

// router.post('/', protect, admin, upload.single('idCardImage'), createRental);
// router.get('/', getRentals);
// router.get('/:id', getRental);
// router.put('/:id', protect, admin, upload.single('idCardImage'), updateRental);
// router.delete('/:id', protect, admin, deleteRental);

// module.exports = router;
import express from 'express';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';
import { createRental, getRentals, getRental, updateRental, deleteRental } from '../controllers/rentalController.js';

const router = express.Router();

router.post('/', protect, adminOnly, upload.single('idCardImage'), createRental);
router.get('/', getRentals);
router.get('/:id', getRental);
router.put('/:id', protect, adminOnly, upload.single('idCardImage'), updateRental);
router.delete('/:id', protect, adminOnly, deleteRental);
export default router;
