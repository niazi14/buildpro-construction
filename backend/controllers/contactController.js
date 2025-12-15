// const Contact = require('../models/Contact');

// // Create contact message
// exports.createContact = async (req, res) => {
//     try {
//         const contact = await Contact.create(req.body);
//         res.status(201).json(contact);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Get all contacts (admin only)
// exports.getContacts = async (req, res) => {
//     try {
//         const contacts = await Contact.find();
//         res.status(200).json(contacts);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Delete contact (admin only)
// exports.deleteContact = async (req, res) => {
//     try {
//         const contact = await Contact.findByIdAndDelete(req.params.id);
//         if (!contact) return res.status(404).json({ message: 'Contact not found' });
//         res.status(200).json({ message: 'Contact deleted successfully' });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };
import Contact from '../models/Contact.js';

// Create contact message
export const createContact = async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all contacts (admin only)
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.status(200).json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete contact (admin only)
export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.status(200).json({ message: 'Contact deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
