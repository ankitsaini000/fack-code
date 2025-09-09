"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const User_1 = __importDefault(require("../models/User"));
const CreatorProfile_1 = require("../models/CreatorProfile");
const BrandProfile_1 = __importDefault(require("../models/BrandProfile"));
const Order_1 = __importDefault(require("../models/Order"));
const Review_1 = __importDefault(require("../models/Review"));
const router = express_1.default.Router();
// Helper to get monthly counts for a model
async function getMonthlyCounts(model, dateField = 'createdAt') {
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
    const data = await getMonthlyCounts(User_1.default);
    res.json({ data });
});
router.get('/creators/monthly', async (req, res) => {
    const data = await getMonthlyCounts(CreatorProfile_1.CreatorProfile);
    res.json({ data });
});
router.get('/brands/monthly', async (req, res) => {
    const data = await getMonthlyCounts(BrandProfile_1.default);
    res.json({ data });
});
// Get platform-wide statistics
router.get('/platform', async (req, res) => {
    try {
        // Get total counts
        const totalUsers = await User_1.default.countDocuments();
        const totalCreators = await CreatorProfile_1.CreatorProfile.countDocuments();
        const totalBrands = await BrandProfile_1.default.countDocuments();
        const totalCompletedOrders = await Order_1.default.countDocuments({ status: 'completed' });
        // Get average creator rating
        const reviews = await Review_1.default.find({});
        let averageCreatorRating = 0;
        if (reviews.length > 0) {
            const totalRating = reviews.reduce((sum, review) => sum + (review.rating || 0), 0);
            averageCreatorRating = totalRating / reviews.length;
        }
        // Get recent activity (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const recentUsers = await User_1.default.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });
        const recentCreators = await CreatorProfile_1.CreatorProfile.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });
        const recentBrands = await BrandProfile_1.default.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });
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
    }
    catch (error) {
        console.error('Error fetching platform stats:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch platform statistics'
        });
    }
});
exports.default = router;
