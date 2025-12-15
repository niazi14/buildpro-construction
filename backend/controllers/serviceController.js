// import Service from '../models/Service.js';

// // Create service (admin only)
// export const createService = async (req, res) => {
//     try {
//         const service = await Service.create(req.body);
//         res.status(201).json(service);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Get all services
// export const getServices = async (req, res) => {
//     try {
//         const services = await Service.find();
//         res.status(200).json(services);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Get single service
// export const getService = async (req, res) => {
//     try {
//         const service = await Service.findById(req.params.id);
//         if (!service) return res.status(404).json({ message: 'Service not found' });
//         res.status(200).json(service);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Update service (admin only)
// export const updateService = async (req, res) => {
//     try {
//         const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
//         if (!service) return res.status(404).json({ message: 'Service not found' });
//         res.status(200).json(service);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Delete service (admin only)
// export const deleteService = async (req, res) => {
//     try {
//         const service = await Service.findByIdAndDelete(req.params.id);
//         if (!service) return res.status(404).json({ message: 'Service not found' });
//         res.status(200).json({ message: 'Service deleted successfully' });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };
import Service from '../models/Service.js';

// Create service (admin only)
export const createService = async (req, res) => {
  try {
    console.log("Create service request body:", req.body);

    const { title, description, price, image } = req.body;

    // Validation
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    if (!price) {
      return res.status(400).json({ message: "Price is required" });
    }

    const service = await Service.create({ title, description, price, image });
    res.status(201).json(service);
  } catch (err) {
    console.error("Service creation error:", err);
    res.status(500).json({ message: err.message });
  }
};

// Get all services
export const getServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.status(200).json(services);
  } catch (err) {
    console.error("Error fetching services:", err);
    res.status(500).json({ message: err.message });
  }
};

// Get single service
export const getService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.status(200).json(service);
  } catch (err) {
    console.error("Error fetching single service:", err);
    res.status(500).json({ message: err.message });
  }
};

// Update service (admin only)
export const updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.status(200).json(service);
  } catch (err) {
    console.error("Error updating service:", err);
    res.status(500).json({ message: err.message });
  }
};

// Delete service (admin only)
export const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.status(200).json({ message: 'Service deleted successfully' });
  } catch (err) {
    console.error("Error deleting service:", err);
    res.status(500).json({ message: err.message });
  }
};
