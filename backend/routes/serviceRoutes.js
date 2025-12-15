import express from 'express';
const router = express.Router();
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { createService, getServices, getService, updateService, deleteService } from '../controllers/serviceController.js';

router.post('/', protect, adminOnly, createService);
router.get('/', getServices);
router.get('/:id', getService);
router.put('/:id', protect, adminOnly, updateService);
router.delete('/:id', protect, adminOnly, deleteService);
export default router;
