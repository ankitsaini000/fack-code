"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkIfSaved = exports.getSavedPromotions = exports.unsavePromotion = exports.savePromotion = void 0;
const User_1 = __importDefault(require("../models/User"));
const Promotion_1 = __importDefault(require("../models/Promotion"));
const express_async_handler_1 = __importDefault(require("express-async-handler"));
// Save a promotion
exports.savePromotion = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    const { promotionId } = req.body;
    const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
    if (!userId) {
        res.status(401).json({ message: 'User not authenticated' });
        return;
    }
    if (!promotionId) {
        res.status(400).json({ message: 'Promotion ID is required' });
        return;
    }
    // Check if promotion exists
    const promotion = await Promotion_1.default.findById(promotionId);
    if (!promotion) {
        res.status(404).json({ message: 'Promotion not found' });
        return;
    }
    // Check if user already saved this promotion
    const user = await User_1.default.findById(userId);
    if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
    }
    if (user.savedPromotions.includes(promotionId)) {
        res.status(400).json({ message: 'Promotion already saved' });
        return;
    }
    // Add promotion to saved list
    user.savedPromotions.push(promotionId);
    await user.save();
    res.status(200).json({
        message: 'Promotion saved successfully',
        savedPromotions: user.savedPromotions
    });
});
// Unsave a promotion
exports.unsavePromotion = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    const { promotionId } = req.params;
    const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
    if (!userId) {
        res.status(401).json({ message: 'User not authenticated' });
        return;
    }
    if (!promotionId) {
        res.status(400).json({ message: 'Promotion ID is required' });
        return;
    }
    const user = await User_1.default.findById(userId);
    if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
    }
    // Remove promotion from saved list
    user.savedPromotions = user.savedPromotions.filter(id => id.toString() !== promotionId);
    await user.save();
    res.status(200).json({
        message: 'Promotion removed from saved list',
        savedPromotions: user.savedPromotions
    });
});
// Get all saved promotions for a user
exports.getSavedPromotions = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
    if (!userId) {
        res.status(401).json({ message: 'User not authenticated' });
        return;
    }
    const user = await User_1.default.findById(userId).populate({
        path: 'savedPromotions',
        populate: {
            path: 'brandId',
            select: 'username avatar verified'
        }
    });
    if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
    }
    res.status(200).json({
        savedPromotions: user.savedPromotions || []
    });
});
// Check if a promotion is saved by the user
exports.checkIfSaved = (0, express_async_handler_1.default)(async (req, res) => {
    var _a;
    const { promotionId } = req.params;
    const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
    if (!userId) {
        res.status(401).json({ message: 'User not authenticated' });
        return;
    }
    if (!promotionId) {
        res.status(400).json({ message: 'Promotion ID is required' });
        return;
    }
    const user = await User_1.default.findById(userId);
    if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
    }
    const isSaved = user.savedPromotions.some(id => id.toString() === promotionId);
    res.status(200).json({ isSaved });
});
