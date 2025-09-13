const SuccessStory = require('../models/SuccessStory');
const User = require('../models/User');

// Get all success stories
const getAllSuccessStories = async (req, res) => {
  try {
    const successStories = await SuccessStory.find()
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 });

    res.json(successStories);
  } catch (error) {
    console.error('Error fetching success stories:', error);
    res.status(500).json({ error: 'Failed to fetch success stories' });
  }
};

// Get single success story by ID
const getSuccessStoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const successStory = await SuccessStory.findById(id).populate('createdBy', 'fullName email');

    if (!successStory) {
      return res.status(404).json({ error: 'Success story not found' });
    }

    res.json(successStory);
  } catch (error) {
    console.error('Error fetching success story:', error);
    res.status(500).json({ error: 'Failed to fetch success story' });
  }
};

// Create new success story
const createSuccessStory = async (req, res) => {
  try {
    const {
      title,
      description,
      content,
      category,
      clientName,
      clientRole,
      company,
      industry,
      projectType,
      duration,
      results,
      metrics,
      testimonial,
      tags,
      status,
      featured
    } = req.body;

    // Get user from token (assuming you have auth middleware)
    const userId = req.user?.id || req.user?._id;
    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const successStory = new SuccessStory({
      title,
      description,
      content,
      category,
      clientName,
      clientRole,
      company,
      industry,
      projectType,
      duration,
      results,
      metrics,
      testimonial,
      tags: Array.isArray(tags) ? tags : [],
      status: status || 'draft',
      featured: featured || false,
      createdBy: userId
    });

    await successStory.save();
    await successStory.populate('createdBy', 'fullName email');

    res.status(201).json(successStory);
  } catch (error) {
    console.error('Error creating success story:', error);
    res.status(500).json({ error: 'Failed to create success story' });
  }
};

// Update success story
const updateSuccessStory = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Remove fields that shouldn't be updated directly
    delete updateData._id;
    delete updateData.createdBy;
    delete updateData.createdAt;
    delete updateData.updatedAt;

    const successStory = await SuccessStory.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('createdBy', 'fullName email');

    if (!successStory) {
      return res.status(404).json({ error: 'Success story not found' });
    }

    res.json(successStory);
  } catch (error) {
    console.error('Error updating success story:', error);
    res.status(500).json({ error: 'Failed to update success story' });
  }
};

// Update success story status
const updateSuccessStoryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['draft', 'published', 'archived'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status. Must be draft, published, or archived' });
    }

    const successStory = await SuccessStory.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate('createdBy', 'fullName email');

    if (!successStory) {
      return res.status(404).json({ error: 'Success story not found' });
    }

    res.json(successStory);
  } catch (error) {
    console.error('Error updating success story status:', error);
    res.status(500).json({ error: 'Failed to update success story status' });
  }
};

// Update success story featured status
const updateSuccessStoryFeatured = async (req, res) => {
  try {
    const { id } = req.params;
    const { featured } = req.body;

    const successStory = await SuccessStory.findByIdAndUpdate(
      id,
      { featured: Boolean(featured) },
      { new: true }
    ).populate('createdBy', 'fullName email');

    if (!successStory) {
      return res.status(404).json({ error: 'Success story not found' });
    }

    res.json(successStory);
  } catch (error) {
    console.error('Error updating success story featured status:', error);
    res.status(500).json({ error: 'Failed to update success story featured status' });
  }
};

// Delete success story
const deleteSuccessStory = async (req, res) => {
  try {
    const { id } = req.params;
    const successStory = await SuccessStory.findByIdAndDelete(id);

    if (!successStory) {
      return res.status(404).json({ error: 'Success story not found' });
    }

    res.json({ message: 'Success story deleted successfully' });
  } catch (error) {
    console.error('Error deleting success story:', error);
    res.status(500).json({ error: 'Failed to delete success story' });
  }
};

// Get success story statistics
const getSuccessStoryStats = async (req, res) => {
  try {
    const totalSuccessStories = await SuccessStory.countDocuments();
    const publishedSuccessStories = await SuccessStory.countDocuments({ status: 'published' });
    const draftSuccessStories = await SuccessStory.countDocuments({ status: 'draft' });
    const archivedSuccessStories = await SuccessStory.countDocuments({ status: 'archived' });
    const featuredSuccessStories = await SuccessStory.countDocuments({ featured: true });
    
    const categoryStats = await SuccessStory.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const industryStats = await SuccessStory.aggregate([
      { $match: { industry: { $exists: true, $ne: null, $ne: '' } } },
      { $group: { _id: '$industry', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const recentSuccessStories = await SuccessStory.find()
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 })
      .limit(5);

    const statusStats = await SuccessStory.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      total: totalSuccessStories,
      published: publishedSuccessStories,
      draft: draftSuccessStories,
      archived: archivedSuccessStories,
      featured: featuredSuccessStories,
      categories: categoryStats,
      industries: industryStats,
      statuses: statusStats,
      recent: recentSuccessStories
    });
  } catch (error) {
    console.error('Error fetching success story stats:', error);
    res.status(500).json({ error: 'Failed to fetch success story statistics' });
  }
};

// Get published success stories (for public API)
const getPublishedSuccessStories = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, industry, featured } = req.query;
    const skip = (page - 1) * limit;

    const query = { status: 'published' };
    if (category) query.category = category;
    if (industry) query.industry = industry;
    if (featured === 'true') query.featured = true;

    const successStories = await SuccessStory.find(query)
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await SuccessStory.countDocuments(query);

    res.json({
      successStories,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Error fetching published success stories:', error);
    res.status(500).json({ error: 'Failed to fetch published success stories' });
  }
};

// Get featured success stories (for public API)
const getFeaturedSuccessStories = async (req, res) => {
  try {
    const { limit = 6 } = req.query;

    const successStories = await SuccessStory.find({ 
      status: 'published', 
      featured: true 
    })
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json(successStories);
  } catch (error) {
    console.error('Error fetching featured success stories:', error);
    res.status(500).json({ error: 'Failed to fetch featured success stories' });
  }
};

module.exports = {
  getAllSuccessStories,
  getSuccessStoryById,
  createSuccessStory,
  updateSuccessStory,
  updateSuccessStoryStatus,
  updateSuccessStoryFeatured,
  deleteSuccessStory,
  getSuccessStoryStats,
  getPublishedSuccessStories,
  getFeaturedSuccessStories
};
