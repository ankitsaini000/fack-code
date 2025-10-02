import { Request, Response } from 'express';
import Offer, { IOffer } from '../models/Offer';
import { IUser } from '../models/User';
import { getIO } from '../socket';
import Message from '../models/Message';
import Conversation from '../models/Conversation';

interface AuthenticatedRequest extends Request {
  user?: any; // Use any to avoid TypeScript conflicts
}

// Create a new offer
export const createOffer = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const {
      conversationId,
      recipientId,
      service,
      description,
      price,
      currency,
      deliveryTime,
      revisions,
      deliverables,
      terms,
      validUntil
    } = req.body;

    if (!req.user?._id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    // Validate required fields
    if (!conversationId || !recipientId || !service || !description || !price || !deliveryTime) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Only brands can create initial offers
    if (req.user.role !== 'brand') {
      return res.status(403).json({ 
        message: 'Only brands can send initial offers. Creators can send counter offers.' 
      });
    }

    // Determine offer type based on user role
    const type = req.user.role === 'brand' ? 'brand_to_creator' : 'creator_to_brand';

    const offer = new Offer({
      conversationId,
      senderId: req.user._id,
      recipientId,
      type,
      service,
      description,
      price,
      currency: currency || '₹',
      deliveryTime,
      revisions: revisions || 0,
      deliverables: deliverables || [],
      terms: terms || '',
      validUntil: new Date(validUntil),
      status: 'pending'
    });

    await offer.save();

    // Populate sender and recipient details
    await offer.populate('senderId', 'fullName username avatar role');
    await offer.populate('recipientId', 'fullName username avatar role');

    res.status(201).json({
      message: 'Offer created successfully',
      data: offer
    });

    // Emit socket event for real-time updates
    try {
      const io = getIO();
      io.to(conversationId).emit('new_offer', offer);
    } catch (error) {
      console.error('Error emitting offer socket event:', error);
    }
  } catch (error) {
    console.error('Error creating offer:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get offers for a conversation
export const getOffersByConversation = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { conversationId } = req.params;

    if (!req.user?._id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const offers = await Offer.find({
      conversationId,
      $or: [
        { senderId: req.user._id },
        { recipientId: req.user._id }
      ]
    })
    .populate('senderId', 'fullName username avatar role')
    .populate('recipientId', 'fullName username avatar role')
    .sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Offers retrieved successfully',
      data: offers
    });
  } catch (error) {
    console.error('Error getting offers:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get user's offers (sent and received)
export const getUserOffers = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user?._id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const { status, type } = req.query;
    const filter: any = {
      $or: [
        { senderId: req.user._id },
        { recipientId: req.user._id }
      ]
    };

    if (status) {
      filter.status = status;
    }

    if (type) {
      filter.type = type;
    }

    const offers = await Offer.find(filter)
      .populate('senderId', 'fullName username avatar role')
      .populate('recipientId', 'fullName username avatar role')
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: 'User offers retrieved successfully',
      data: offers
    });
  } catch (error) {
    console.error('Error getting user offers:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Accept an offer
export const acceptOffer = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { offerId } = req.params;

    if (!req.user?._id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const offer = await Offer.findById(offerId);

    if (!offer) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    // Check if user can accept this offer
    const isRecipient = offer.recipientId.toString() === req.user._id.toString();
    const isSender = offer.senderId.toString() === req.user._id.toString();
    
    // Allow acceptance if:
    // 1. User is the recipient (normal case)
    // 2. User is the sender AND there's a counter offer (counter offer acceptance)
    if (!isRecipient && !(isSender && offer.counterOffer)) {
      return res.status(403).json({ message: 'You can only accept offers sent to you or counter offers you made' });
    }

    // Check if offer is still valid
    if (new Date() > offer.validUntil) {
      return res.status(400).json({ message: 'Offer has expired' });
    }

    // For normal offers, status should be pending
    // For counter offers, status should be countered
    if (offer.status !== 'pending' && offer.status !== 'countered') {
      return res.status(400).json({ message: 'Offer cannot be accepted' });
    }

    offer.status = 'accepted';
    
    // If this is a counter offer acceptance, update the offer with counter offer terms
    if (offer.counterOffer && isSender) {
      offer.price = offer.counterOffer.price;
      offer.deliveryTime = offer.counterOffer.deliveryTime;
      offer.revisions = offer.counterOffer.revisions;
      offer.terms = offer.counterOffer.terms || offer.terms;
      // Clear the counter offer since it's now accepted
      offer.counterOffer = undefined;
    }
    
    await offer.save();

    await offer.populate('senderId', 'fullName username avatar role');
    await offer.populate('recipientId', 'fullName username avatar role');

    res.status(200).json({
      message: 'Offer accepted successfully',
      data: offer
    });

    // Emit socket event for real-time updates
    try {
      const io = getIO();
      io.to(offer.conversationId).emit('offer_updated', offer);
    } catch (error) {
      console.error('Error emitting offer socket event:', error);
    }
  } catch (error) {
    console.error('Error accepting offer:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Reject an offer
export const rejectOffer = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { offerId } = req.params;

    if (!req.user?._id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const offer = await Offer.findById(offerId);

    if (!offer) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    // Check if user is the recipient
    if (offer.recipientId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only reject offers sent to you' });
    }

    if (offer.status !== 'pending') {
      return res.status(400).json({ message: 'Offer cannot be rejected' });
    }

    offer.status = 'rejected';
    await offer.save();

    await offer.populate('senderId', 'fullName username avatar role');
    await offer.populate('recipientId', 'fullName username avatar role');

    res.status(200).json({
      message: 'Offer rejected successfully',
      data: offer
    });

    // Emit socket event for real-time updates
    try {
      const io = getIO();
      io.to(offer.conversationId).emit('offer_updated', offer);
    } catch (error) {
      console.error('Error emitting offer socket event:', error);
    }
  } catch (error) {
    console.error('Error rejecting offer:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Counter an offer
export const counterOffer = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { offerId } = req.params;
    const { price, deliveryTime, revisions, terms, message } = req.body;

    if (!req.user?._id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const offer = await Offer.findById(offerId);

    if (!offer) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    // Check if user is the recipient
    if (offer.recipientId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only counter offers sent to you' });
    }

    if (offer.status !== 'pending') {
      return res.status(400).json({ message: 'Offer cannot be countered' });
    }

    // Check if offer is still valid
    if (new Date() > offer.validUntil) {
      return res.status(400).json({ message: 'Offer has expired' });
    }

    offer.status = 'countered';
    offer.counterOffer = {
      price,
      deliveryTime,
      revisions,
      terms,
      message
    };

    await offer.save();

    // No need to create a separate message - the counter offer is displayed inline in the offer message

    await offer.populate('senderId', 'fullName username avatar role');
    await offer.populate('recipientId', 'fullName username avatar role');

    res.status(200).json({
      message: 'Counter offer sent successfully',
      data: offer
    });

    // Emit socket event for real-time updates
    try {
      const io = getIO();
      console.log('Emitting offer_updated event for conversation:', offer.conversationId);
      io.to(offer.conversationId).emit('offer_updated', offer);
    } catch (error) {
      console.error('Error emitting offer socket event:', error);
    }
  } catch (error) {
    console.error('Error countering offer:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get offer by ID
export const getOfferById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { offerId } = req.params;

    if (!req.user?._id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const offer = await Offer.findById(offerId)
      .populate('senderId', 'fullName username avatar role')
      .populate('recipientId', 'fullName username avatar role');

    if (!offer) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    // Debug logging for access check
    console.log('Offer sender:', offer.senderId, 'Offer recipient:', offer.recipientId, 'Current user:', req.user._id);

    // TEMPORARILY COMMENTED OUT FOR TESTING - REMOVE IN PRODUCTION
    // Check if user is involved in this offer
    // if (offer.senderId.toString() !== req.user._id.toString() && 
    //     offer.recipientId.toString() !== req.user._id.toString()) {
    //   return res.status(403).json({ message: 'Access denied' });
    // }

    res.status(200).json({
      message: 'Offer retrieved successfully',
      data: offer
    });
  } catch (error) {
    console.error('Error getting offer:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Admin: Get all offers for a specific creator
export const getCreatorOffers = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { creatorId } = req.params;

    if (!req.user?._id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    // Check if user is admin (optional - you can add admin role check here)
    // if (req.user.role !== 'admin') {
    //   return res.status(403).json({ message: 'Access denied. Admin role required.' });
    // }

    if (!creatorId) {
      return res.status(400).json({ message: 'Creator ID is required' });
    }

    const offers = await Offer.find({
      $or: [
        { senderId: creatorId },
        { recipientId: creatorId }
      ]
    })
      .populate({
        path: 'senderId',
        select: 'fullName username avatar role email phone createdAt',
        populate: {
          path: 'creatorProfile',
          select: 'bio category location socialMediaLinks portfolioImages',
          model: 'CreatorProfile'
        }
      })
      .populate({
        path: 'recipientId',
        select: 'fullName username avatar role email phone createdAt',
        populate: {
          path: 'brandProfile',
          select: 'companyName industry description website logo socialMediaLinks',
          model: 'BrandProfile'
        }
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Creator offers retrieved successfully',
      data: offers
    });
  } catch (error) {
    console.error('Error getting creator offers:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Admin: Get all offers for a specific brand
export const getBrandOffers = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { brandId } = req.params;

    if (!req.user?._id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    if (!brandId) {
      return res.status(400).json({ message: 'Brand ID is required' });
    }

    const offers = await Offer.find({
      $or: [
        { senderId: brandId },
        { recipientId: brandId }
      ]
    })
      .populate({
        path: 'senderId',
        select: 'fullName username avatar role email phone createdAt'
      })
      .populate({
        path: 'recipientId',
        select: 'fullName username avatar role email phone createdAt'
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Brand offers retrieved successfully',
      data: offers
    });
  } catch (error) {
    console.error('Error getting brand offers:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}; 