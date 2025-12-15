// const express = require('express');
// const router = express.Router();
// const { protect, admin } = require('../middleware/authMiddleware');
// const { updateSettings, getSettings } = require('../controllers/settingsController');

// router.get('/', getSettings);
// router.put('/', protect, admin, updateSettings);

// module.exports = router;
import express from 'express';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { updateSettings, getSettings } from '../controllers/settingsController.js';

const router = express.Router();

router.get('/', getSettings);
router.put('/', protect, adminOnly, updateSettings);

export default router;
