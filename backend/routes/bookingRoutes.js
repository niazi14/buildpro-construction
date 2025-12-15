import express from 'express';
const router = express.Router();
import { protect, admin } from '../middleware/authMiddleware.js';
import { createBooking, getBookings, getBooking, updateBooking, deleteBooking } from '../controllers/bookingController.js';

router.post('/', protect, createBooking);
router.get('/', protect, admin, getBookings);
router.get('/:id', protect, getBooking);
router.put('/:id', protect, admin, updateBooking);
router.delete('/:id', protect, admin, deleteBooking);

export default router;
