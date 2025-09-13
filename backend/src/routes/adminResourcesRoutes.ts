import express from 'express';
// @ts-ignore
import * as adminResourcesController from '../controllers/adminResourcesController';

const {
  getAllResources, 
  getResourceById, 
  createResource, 
  updateResourceStatus, 
  updateResource, 
  deleteResource, 
  getResourceStats,
  upload 
} = adminResourcesController as any;
import { protect } from '../middleware/auth';

const router = express.Router();

// Get all resources
router.get('/', protect, getAllResources);

// Get resource statistics
router.get('/stats', protect, getResourceStats);

// Get single resource by ID
router.get('/:id', protect, getResourceById);

// Create new resource (with file upload)
router.post('/', protect, upload.single('file'), createResource);

// Update resource status (activate/deactivate)
router.patch('/:id/status', protect, updateResourceStatus);

// Update resource details
router.put('/:id', protect, updateResource);

// Delete resource
router.delete('/:id', protect, deleteResource);

export default router;
