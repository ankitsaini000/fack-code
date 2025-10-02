"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
// @ts-ignore
const adminResourcesController = require('../controllers/adminResourcesController');
const auth_1 = require("../middleware/auth");
const { getAllResources, getResourceById, createResource, updateResourceStatus, updateResource, deleteResource, getResourceStats, upload } = adminResourcesController;
const router = express_1.default.Router();
// Get all resources
router.get('/', auth_1.protect, getAllResources);
// Get resource statistics
router.get('/stats', auth_1.protect, getResourceStats);
// Get single resource by ID
router.get('/:id', auth_1.protect, getResourceById);
// Create new resource (with file upload)
router.post('/', auth_1.protect, upload.single('file'), createResource);
// Update resource status (activate/deactivate)
router.patch('/:id/status', auth_1.protect, updateResourceStatus);
// Update resource details
router.put('/:id', auth_1.protect, updateResource);
// Delete resource
router.delete('/:id', auth_1.protect, deleteResource);
exports.default = router;
