// const express = require('express');
// const router = express.Router();
// const { protect, admin } = require('../middleware/authMiddleware');
// const { getUsers, getUser, updateUser, deleteUser } = require('../controllers/userController');

// router.get('/', protect, admin, getUsers); // admin only
// router.get('/:id', protect, getUser);
// router.put('/:id', protect, updateUser);
// router.delete('/:id', protect, admin, deleteUser); // admin only

// module.exports = router;
import express from 'express';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { getUsers, getUser, updateUser, deleteUser } from '../controllers/userController.js';

const router = express.Router();

router.get('/', protect, adminOnly, getUsers);          // admin only
router.get('/:id', protect, getUser);
router.put('/:id', protect, updateUser);
router.delete('/:id', protect, adminOnly, deleteUser);  // admin only

export default router;
