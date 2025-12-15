import express from 'express';
const router = express.Router();
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { createContact, getContacts, deleteContact } from '../controllers/contactController.js';

router.post('/', createContact);
router.get('/', protect, adminOnly, getContacts);
router.delete('/:id', protect, adminOnly, deleteContact);

export default router;
