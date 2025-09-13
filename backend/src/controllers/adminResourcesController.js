const Resource = require('../models/Resource');
const User = require('../models/User');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../uploads/resources');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    // Allow all file types for now, but you can restrict if needed
    cb(null, true);
  }
});

// Get all resources
const getAllResources = async (req, res) => {
  try {
    const resources = await Resource.find()
      .populate('uploadedBy', 'fullName email')
      .sort({ createdAt: -1 });

    res.json(resources);
  } catch (error) {
    console.error('Error fetching resources:', error);
    res.status(500).json({ error: 'Failed to fetch resources' });
  }
};

// Get single resource by ID
const getResourceById = async (req, res) => {
  try {
    const { id } = req.params;
    const resource = await Resource.findById(id).populate('uploadedBy', 'fullName email');

    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }

    res.json(resource);
  } catch (error) {
    console.error('Error fetching resource:', error);
    res.status(500).json({ error: 'Failed to fetch resource' });
  }
};

// Create new resource
const createResource = async (req, res) => {
  try {
    const { title, description, category, tags } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Get user from token (assuming you have auth middleware)
    const userId = req.user?.id || req.user?._id;
    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Parse tags if provided as comma-separated string
    const tagsArray = tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];

    const resource = new Resource({
      title,
      description,
      fileUrl: `/uploads/resources/${file.filename}`,
      fileName: file.originalname,
      fileSize: file.size,
      fileType: file.mimetype,
      category,
      tags: tagsArray,
      uploadedBy: userId
    });

    await resource.save();
    await resource.populate('uploadedBy', 'fullName email');

    res.status(201).json(resource);
  } catch (error) {
    console.error('Error creating resource:', error);
    res.status(500).json({ error: 'Failed to create resource' });
  }
};

// Update resource status (activate/deactivate)
const updateResourceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const resource = await Resource.findByIdAndUpdate(
      id,
      { isActive },
      { new: true }
    ).populate('uploadedBy', 'fullName email');

    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }

    res.json(resource);
  } catch (error) {
    console.error('Error updating resource status:', error);
    res.status(500).json({ error: 'Failed to update resource status' });
  }
};

// Update resource details
const updateResource = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, tags } = req.body;

    const updateData = {};
    if (title) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category;
    if (tags !== undefined) {
      updateData.tags = tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];
    }

    const resource = await Resource.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    ).populate('uploadedBy', 'fullName email');

    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }

    res.json(resource);
  } catch (error) {
    console.error('Error updating resource:', error);
    res.status(500).json({ error: 'Failed to update resource' });
  }
};

// Delete resource
const deleteResource = async (req, res) => {
  try {
    const { id } = req.params;
    const resource = await Resource.findById(id);

    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }

    // Delete the file from filesystem
    const filePath = path.join(__dirname, '../../uploads/resources', path.basename(resource.fileUrl));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await Resource.findByIdAndDelete(id);
    res.json({ message: 'Resource deleted successfully' });
  } catch (error) {
    console.error('Error deleting resource:', error);
    res.status(500).json({ error: 'Failed to delete resource' });
  }
};

// Get resource statistics
const getResourceStats = async (req, res) => {
  try {
    const totalResources = await Resource.countDocuments();
    const activeResources = await Resource.countDocuments({ isActive: true });
    const inactiveResources = await Resource.countDocuments({ isActive: false });
    
    const categoryStats = await Resource.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const recentUploads = await Resource.find()
      .populate('uploadedBy', 'fullName email')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      total: totalResources,
      active: activeResources,
      inactive: inactiveResources,
      categories: categoryStats,
      recentUploads
    });
  } catch (error) {
    console.error('Error fetching resource stats:', error);
    res.status(500).json({ error: 'Failed to fetch resource statistics' });
  }
};

module.exports = {
  getAllResources,
  getResourceById,
  createResource,
  updateResourceStatus,
  updateResource,
  deleteResource,
  getResourceStats,
  upload
};
