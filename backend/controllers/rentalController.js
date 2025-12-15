import Rental from '../models/Rental.js';

// Create rental (admin only)
export const createRental = async (req, res) => {
    try {
        const rentalData = { ...req.body };
        if (req.file) rentalData.idCardImage = req.file.filename; // Multer upload
        const rental = await Rental.create(rentalData);
        res.status(201).json(rental);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all rentals
export const getRentals = async (req, res) => {
    try {
        const rentals = await Rental.find();
        res.status(200).json({rentals});
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get single rental
export const getRental = async (req, res) => {
    try {
        const rental = await Rental.findById(req.params.id);
        if (!rental) return res.status(404).json({ message: 'Rental not found' });
        res.status(200).json(rental);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update rental (admin only)
export const updateRental = async (req, res) => {
    try {
        const updatedData = { ...req.body };
        if (req.file) updatedData.idCardImage = req.file.filename;
        const rental = await Rental.findByIdAndUpdate(req.params.id, updatedData, { new: true });
        if (!rental) return res.status(404).json({ message: 'Rental not found' });
        res.status(200).json(rental);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete rental (admin only)
export const deleteRental = async (req, res) => {
    try {
        const rental = await Rental.findByIdAndDelete(req.params.id);
        if (!rental) return res.status(404).json({ message: 'Rental not found' });
        res.status(200).json({ message: 'Rental deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
