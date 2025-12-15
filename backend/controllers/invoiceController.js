// const Invoice = require('../models/Invoice');

// // Create invoice (admin only)
// exports.createInvoice = async (req, res) => {
//     try {
//         const invoice = await Invoice.create(req.body);
//         res.status(201).json(invoice);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Get all invoices
// exports.getInvoices = async (req, res) => {
//     try {
//         const invoices = await Invoice.find();
//         res.status(200).json(invoices);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Get single invoice
// exports.getInvoice = async (req, res) => {
//     try {
//         const invoice = await Invoice.findById(req.params.id);
//         if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
//         res.status(200).json(invoice);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Update invoice (admin only)
// exports.updateInvoice = async (req, res) => {
//     try {
//         const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
//         if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
//         res.status(200).json(invoice);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Delete invoice (admin only)
// exports.deleteInvoice = async (req, res) => {
//     try {
//         const invoice = await Invoice.findByIdAndDelete(req.params.id);
//         if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
//         res.status(200).json({ message: 'Invoice deleted successfully' });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };
import Invoice from '../models/Invoice.js';

// Create invoice (admin only)
export const createInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.create(req.body);
        res.status(201).json(invoice);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all invoices
export const getInvoices = async (req, res) => {
    try {
        const invoices = await Invoice.find();
        res.status(200).json(invoices);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get single invoice
export const getInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.findById(req.params.id);
        if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
        res.status(200).json(invoice);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update invoice (admin only)
export const updateInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
        res.status(200).json(invoice);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete invoice (admin only)
export const deleteInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.findByIdAndDelete(req.params.id);
        if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
        res.status(200).json({ message: 'Invoice deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
