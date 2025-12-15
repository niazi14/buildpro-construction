// const router = express.Router();
// const { protect, admin } = require('../middleware/authMiddleware');
// const { createInvoice, getInvoices, getInvoice, updateInvoice, deleteInvoice } = require('../controllers/invoiceController');

// router.post('/', protect, admin, createInvoice);
// router.get('/', protect, admin, getInvoices);
// router.get('/:id', protect, getInvoice);
// router.put('/:id', protect, admin, updateInvoice);
// router.delete('/:id', protect, admin, deleteInvoice);

// module.exports = router;
// =======
// import express from 'express';
// const router = express.Router();
// import { protect, admin } from '../middleware/authMiddleware.js';
// import { createInvoice, getInvoices, getInvoice, updateInvoice, deleteInvoice } from '../controllers/invoiceController.js';

// router.post('/', protect, admin, createInvoice);
// router.get('/', protect, admin, getInvoices);
// router.get('/:id', protect, getInvoice);
// router.put('/:id', protect, admin, updateInvoice);
// router.delete('/:id', protect, admin, deleteInvoice);

// export default router;
// backend/routes/invoiceRoutes.js
import express from 'express';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { createInvoice, getInvoices, getInvoice, updateInvoice, deleteInvoice } from '../controllers/invoiceController.js';

const router = express.Router();

router.post('/', protect, adminOnly, createInvoice);
router.get('/', protect, adminOnly, getInvoices);
router.get('/:id', protect, getInvoice);
router.put('/:id', protect, adminOnly, updateInvoice);
router.delete('/:id', protect, adminOnly, deleteInvoice);

export default router;
