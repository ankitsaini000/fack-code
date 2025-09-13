const CaseStudy = require('../models/CaseStudy');
const User = require('../models/User');

// Get all case studies
const getAllCaseStudies = async (req, res) => {
  try {
    const caseStudies = await CaseStudy.find()
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 });

    res.json(caseStudies);
  } catch (error) {
    console.error('Error fetching case studies:', error);
    res.status(500).json({ error: 'Failed to fetch case studies' });
  }
};

// Get single case study by ID
const getCaseStudyById = async (req, res) => {
  try {
    const { id } = req.params;
    const caseStudy = await CaseStudy.findById(id).populate('createdBy', 'fullName email');

    if (!caseStudy) {
      return res.status(404).json({ error: 'Case study not found' });
    }

    res.json(caseStudy);
  } catch (error) {
    console.error('Error fetching case study:', error);
    res.status(500).json({ error: 'Failed to fetch case study' });
  }
};

// Create new case study
const createCaseStudy = async (req, res) => {
  try {
    const {
      title,
      description,
      content,
      industry,
      clientName,
      projectDuration,
      budget,
      results,
      challenges,
      solutions,
      tags,
      status,
      featured
    } = req.body;

    // Get user from token (assuming you have auth middleware)
    const userId = req.user?.id || req.user?._id;
    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const caseStudy = new CaseStudy({
      title,
      description,
      content,
      industry,
      clientName,
      projectDuration,
      budget,
      results,
      challenges,
      solutions,
      tags: Array.isArray(tags) ? tags : [],
      status: status || 'draft',
      featured: featured || false,
      createdBy: userId
    });

    await caseStudy.save();
    await caseStudy.populate('createdBy', 'fullName email');

    res.status(201).json(caseStudy);
  } catch (error) {
    console.error('Error creating case study:', error);
    res.status(500).json({ error: 'Failed to create case study' });
  }
};

// Update case study
const updateCaseStudy = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Remove fields that shouldn't be updated directly
    delete updateData._id;
    delete updateData.createdBy;
    delete updateData.createdAt;
    delete updateData.updatedAt;

    const caseStudy = await CaseStudy.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('createdBy', 'fullName email');

    if (!caseStudy) {
      return res.status(404).json({ error: 'Case study not found' });
    }

    res.json(caseStudy);
  } catch (error) {
    console.error('Error updating case study:', error);
    res.status(500).json({ error: 'Failed to update case study' });
  }
};

// Update case study status
const updateCaseStudyStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['draft', 'published', 'archived'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status. Must be draft, published, or archived' });
    }

    const caseStudy = await CaseStudy.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate('createdBy', 'fullName email');

    if (!caseStudy) {
      return res.status(404).json({ error: 'Case study not found' });
    }

    res.json(caseStudy);
  } catch (error) {
    console.error('Error updating case study status:', error);
    res.status(500).json({ error: 'Failed to update case study status' });
  }
};

// Update case study featured status
const updateCaseStudyFeatured = async (req, res) => {
  try {
    const { id } = req.params;
    const { featured } = req.body;

    const caseStudy = await CaseStudy.findByIdAndUpdate(
      id,
      { featured: Boolean(featured) },
      { new: true }
    ).populate('createdBy', 'fullName email');

    if (!caseStudy) {
      return res.status(404).json({ error: 'Case study not found' });
    }

    res.json(caseStudy);
  } catch (error) {
    console.error('Error updating case study featured status:', error);
    res.status(500).json({ error: 'Failed to update case study featured status' });
  }
};

// Delete case study
const deleteCaseStudy = async (req, res) => {
  try {
    const { id } = req.params;
    const caseStudy = await CaseStudy.findByIdAndDelete(id);

    if (!caseStudy) {
      return res.status(404).json({ error: 'Case study not found' });
    }

    res.json({ message: 'Case study deleted successfully' });
  } catch (error) {
    console.error('Error deleting case study:', error);
    res.status(500).json({ error: 'Failed to delete case study' });
  }
};

// Get case study statistics
const getCaseStudyStats = async (req, res) => {
  try {
    const totalCaseStudies = await CaseStudy.countDocuments();
    const publishedCaseStudies = await CaseStudy.countDocuments({ status: 'published' });
    const draftCaseStudies = await CaseStudy.countDocuments({ status: 'draft' });
    const archivedCaseStudies = await CaseStudy.countDocuments({ status: 'archived' });
    const featuredCaseStudies = await CaseStudy.countDocuments({ featured: true });
    
    const industryStats = await CaseStudy.aggregate([
      { $group: { _id: '$industry', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const recentCaseStudies = await CaseStudy.find()
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 })
      .limit(5);

    const statusStats = await CaseStudy.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      total: totalCaseStudies,
      published: publishedCaseStudies,
      draft: draftCaseStudies,
      archived: archivedCaseStudies,
      featured: featuredCaseStudies,
      industries: industryStats,
      statuses: statusStats,
      recent: recentCaseStudies
    });
  } catch (error) {
    console.error('Error fetching case study stats:', error);
    res.status(500).json({ error: 'Failed to fetch case study statistics' });
  }
};

// Get published case studies (for public API)
const getPublishedCaseStudies = async (req, res) => {
  try {
    const { page = 1, limit = 10, industry, featured } = req.query;
    const skip = (page - 1) * limit;

    const query = { status: 'published' };
    if (industry) query.industry = industry;
    if (featured === 'true') query.featured = true;

    const caseStudies = await CaseStudy.find(query)
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await CaseStudy.countDocuments(query);

    res.json({
      caseStudies,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Error fetching published case studies:', error);
    res.status(500).json({ error: 'Failed to fetch published case studies' });
  }
};

module.exports = {
  getAllCaseStudies,
  getCaseStudyById,
  createCaseStudy,
  updateCaseStudy,
  updateCaseStudyStatus,
  updateCaseStudyFeatured,
  deleteCaseStudy,
  getCaseStudyStats,
  getPublishedCaseStudies
};
