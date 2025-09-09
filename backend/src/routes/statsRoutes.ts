import express from 'express';
import User from '../models/User';
import { CreatorProfile } from '../models/CreatorProfile';
import BrandProfile from '../models/BrandProfile';
import Order from '../models/Order';
import Review from '../models/Review';

const router = express.Router();

// Helper to get monthly counts for a model
async function getMonthlyCounts(model: any, dateField = 'createdAt') {
  const now = new Date();
  const months = [];
  for (let i = 11; i >= 0; i--) {
    const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
    const count = await model.countDocuments({
      [dateField]: { $gte: start, $lt: end }
    });
    months.push({ month: start.toLocaleString('default', { month: 'short' }), value: count });
  }
  return months;
}

router.get('/active-users/monthly', async (req, res) => {
  // You may want to filter for isActive: true, or use login logs if you have them
  const data = await getMonthlyCounts(User);
  res.json({ data });
});

router.get('/creators/monthly', async (req, res) => {
  const data = await getMonthlyCounts(CreatorProfile);
  res.json({ data });
});

router.get('/brands/monthly', async (req, res) => {
  const data = await getMonthlyCounts(BrandProfile);
  res.json({ data });
});

// Get platform-wide statistics
router.get('/platform', async (req, res) => {
  try {
    // Get total counts
    const totalUsers = await User.countDocuments();
    const totalCreators = await CreatorProfile.countDocuments();
    const totalBrands = await BrandProfile.countDocuments();
    const totalCompletedOrders = await Order.countDocuments({ status: 'completed' });

    // Get average creator rating
    const reviews = await Review.find({});
    let averageCreatorRating = 0;
    if (reviews.length > 0) {
      const totalRating = reviews.reduce((sum, review) => sum + (review.rating || 0), 0);
      averageCreatorRating = totalRating / reviews.length;
    }

    // Get recent activity (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const recentUsers = await User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });
    const recentCreators = await CreatorProfile.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });
    const recentBrands = await BrandProfile.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });

    res.json({
      success: true,
      data: {
        totalUsers,
        totalCreators,
        totalBrands,
        totalCompletedOrders,
        averageCreatorRating: Math.round(averageCreatorRating * 10) / 10, // Round to 1 decimal
        recentActivity: {
          users: recentUsers,
          creators: recentCreators,
          brands: recentBrands
        }
      }
    });
  } catch (error) {
    console.error('Error fetching platform stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch platform statistics'
    });
  }
});

export default router; 