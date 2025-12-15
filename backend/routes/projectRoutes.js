// import express from 'express';
// const router = express.Router();
// import { protect, admin } from '../middleware/authMiddleware.js';
// import { createProject, getProjects, getProject, updateProject, deleteProject } from '../controllers/projectController.js';

// router.post('/', protect, admin, createProject);
// router.get('/', getProjects);
// router.get('/:id', getProject);
// router.put('/:id', protect, admin, updateProject);
// router.delete('/:id', protect, admin, deleteProject);

// export default router;
import express from 'express';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { createProject, getProjects, getProject, updateProject, deleteProject } from '../controllers/projectController.js';

const router = express.Router();

// Create project (admin only)
router.post('/', protect, adminOnly, createProject);

// Get all projects (protected)
router.get('/', protect, getProjects);

// Get single project (protected)
router.get('/:id', protect, getProject);

// Update project (admin only)
router.put('/:id', protect, adminOnly, updateProject);

// Delete project (admin only)
router.delete('/:id', protect, adminOnly, deleteProject);

export default router;
