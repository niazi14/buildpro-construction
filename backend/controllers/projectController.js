// const Project = require('../models/Project');

// // Create project (admin only)
// exports.createProject = async (req, res) => {
//     try {
//         const project = await Project.create(req.body);
//         res.status(201).json(project);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Get all projects
// exports.getProjects = async (req, res) => {
//     try {
//         const projects = await Project.find();
//         res.status(200).json(projects);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Get single project
// exports.getProject = async (req, res) => {
//     try {
//         const project = await Project.findById(req.params.id);
//         if (!project) return res.status(404).json({ message: 'Project not found' });
//         res.status(200).json(project);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Update project (admin only)
// exports.updateProject = async (req, res) => {
//     try {
//         const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
//         if (!project) return res.status(404).json({ message: 'Project not found' });
//         res.status(200).json(project);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Delete project (admin only)
// exports.deleteProject = async (req, res) => {
//     try {
//         const project = await Project.findByIdAndDelete(req.params.id);
//         if (!project) return res.status(404).json({ message: 'Project not found' });
//         res.status(200).json({ message: 'Project deleted successfully' });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };
// backend/controllers/projectController.js
import Project from '../models/Project.js';

// Create project (admin only)
export const createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all projects
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single project
export const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update project (admin only)
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete project (admin only)
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.status(200).json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
