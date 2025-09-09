import { Request, Response } from 'express';
import User from '../models/User';
import Promotion from '../models/Promotion';
import asyncHandler from 'express-async-handler';

// Save a promotion
export const savePromotion = asyncHandler(async (req: Request, res: Response) => {
  const { promotionId } = req.body;
  const userId = req.user?._id;

  if (!userId) {
    res.status(401).json({ message: 'User not authenticated' });
    return;
  }

  if (!promotionId) {
    res.status(400).json({ message: 'Promotion ID is required' });
    return;
  }

  // Check if promotion exists
  const promotion = await Promotion.findById(promotionId);
  if (!promotion) {
    res.status(404).json({ message: 'Promotion not found' });
    return;
  }

  // Check if user already saved this promotion
  const user = await User.findById(userId);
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
export const unsavePromotion = asyncHandler(async (req: Request, res: Response) => {
  const { promotionId } = req.params;
  const userId = req.user?._id;

  if (!userId) {
    res.status(401).json({ message: 'User not authenticated' });
    return;
  }

  if (!promotionId) {
    res.status(400).json({ message: 'Promotion ID is required' });
    return;
  }

  const user = await User.findById(userId);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  // Remove promotion from saved list
  user.savedPromotions = user.savedPromotions.filter(
    id => id.toString() !== promotionId
  );
  await user.save();

  res.status(200).json({ 
    message: 'Promotion removed from saved list',
    savedPromotions: user.savedPromotions 
  });
});

// Get all saved promotions for a user
export const getSavedPromotions = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?._id;

  if (!userId) {
    res.status(401).json({ message: 'User not authenticated' });
    return;
  }

  const user = await User.findById(userId).populate({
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
export const checkIfSaved = asyncHandler(async (req: Request, res: Response) => {
  const { promotionId } = req.params;
  const userId = req.user?._id;

  if (!userId) {
    res.status(401).json({ message: 'User not authenticated' });
    return;
  }

  if (!promotionId) {
    res.status(400).json({ message: 'Promotion ID is required' });
    return;
  }

  const user = await User.findById(userId);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  const isSaved = user.savedPromotions.some(
    id => id.toString() === promotionId
  );

  res.status(200).json({ isSaved });
});
