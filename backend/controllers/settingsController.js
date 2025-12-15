import Settings from '../models/Settings.js';

// Get settings (admin only)
export const getSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = await Settings.create({ siteName: 'BuildPro Construction', contactEmail: 'info@buildpro.com' });
        }
        res.status(200).json(settings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update settings (admin only)
export const updateSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = await Settings.create(req.body);
        } else {
            settings = await Settings.findByIdAndUpdate(settings._id, req.body, { new: true });
        }
        res.status(200).json(settings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
