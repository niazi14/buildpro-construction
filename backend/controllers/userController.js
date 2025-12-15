// const User = require('../models/User');
// const bcrypt = require('bcryptjs');

// // Get all users (admin only)
// exports.getUsers = async (req, res) => {
//     try {
//         const users = await User.find().select('-password');
//         res.status(200).json(users);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Get single user by ID
// exports.getUser = async (req, res) => {
//     try {
//         const user = await User.findById(req.params.id).select('-password');
//         if (!user) return res.status(404).json({ message: 'User not found' });
//         res.status(200).json(user);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Update user profile
// exports.updateUser = async (req, res) => {
//     try {
//         const { name, email, role } = req.body;
//         const updatedData = { name, email };
//         if (role) updatedData.role = role;

//         const user = await User.findByIdAndUpdate(req.params.id, updatedData, { new: true }).select('-password');
//         res.status(200).json(user);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Delete user
// exports.deleteUser = async (req, res) => {
//     try {
//         const user = await User.findByIdAndDelete(req.params.id);
//         if (!user) return res.status(404).json({ message: 'User not found' });
//         res.status(200).json({ message: 'User deleted successfully' });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };
import User from '../models/User.js';
import bcrypt from 'bcryptjs';

// Get all users (admin only)
export const getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get single user by ID
export const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update user profile
export const updateUser = async (req, res) => {
    try {
        const { name, email, role } = req.body;
        const updatedData = { name, email };
        if (role) updatedData.role = role;

        const user = await User.findByIdAndUpdate(req.params.id, updatedData, { new: true }).select('-password');
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete user
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

