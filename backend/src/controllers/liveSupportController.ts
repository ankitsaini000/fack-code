import { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import LiveSupportMessage, { ILiveSupportMessage } from '../models/LiveSupportMessage';
import User from '../models/User';

// Validation middleware
export const validateLiveSupportMessage = [
  body('userName').trim().notEmpty().withMessage('User name is required'),
  body('userEmail').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('userRole').isIn(['client', 'creator', 'admin', 'brand']).withMessage('Valid user role is required'),
  body('message').trim().isLength({ min: 10, max: 5000 }).withMessage('Message must be between 10 and 5000 characters'),
  body('category').optional().isIn(['technical', 'billing', 'account', 'general', 'feature_request', 'bug_report']),
  body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']),
];

// Create a new support message
export const createSupportMessage = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const {
      userName,
      userEmail,
      userRole,
      message,
      category = 'general',
      priority = 'medium',
      userId,
    } = req.body;

    // Create new support message
    const supportMessage = new LiveSupportMessage({
      userId: userId || null,
      userName,
      userEmail,
      userRole,
      message,
      category,
      priority,
      status: 'pending',
    });

    const savedMessage = await supportMessage.save();

    res.status(201).json({
      success: true,
      message: 'Support message created successfully',
      data: savedMessage,
    });
  } catch (error: any) {
    console.error('Error creating support message:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create support message',
      error: error.message,
    });
  }
};

// Get all support messages (admin only)
export const getAllSupportMessages = async (req: Request, res: Response) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      priority,
      category,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    const filter: any = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;

    const skip = (Number(page) - 1) * Number(limit);
    const sort: any = {};
    sort[sortBy as string] = sortOrder === 'desc' ? -1 : 1;

    const messages = await LiveSupportMessage.find(filter)
      .populate('userId', 'fullName email avatar')
      .populate('adminId', 'fullName email')
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    const total = await LiveSupportMessage.countDocuments(filter);

    res.json({
      success: true,
      data: {
        messages,
        pagination: {
          currentPage: Number(page),
          totalPages: Math.ceil(total / Number(limit)),
          totalMessages: total,
          hasNext: skip + messages.length < total,
          hasPrev: Number(page) > 1,
        },
      },
    });
  } catch (error: any) {
    console.error('Error fetching support messages:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch support messages',
      error: error.message,
    });
  }
};

// Get support message by ID
export const getSupportMessageById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const message = await LiveSupportMessage.findById(id)
      .populate('userId', 'fullName email avatar')
      .populate('adminId', 'fullName email');

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Support message not found',
      });
    }

    res.json({
      success: true,
      data: message,
    });
  } catch (error: any) {
    console.error('Error fetching support message:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch support message',
      error: error.message,
    });
  }
};

// Update support message status and add admin response
export const updateSupportMessage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, adminResponse, priority } = req.body;
    const adminId = (req as any).user?.id;

    const message = await LiveSupportMessage.findById(id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Support message not found',
      });
    }

    // Get admin user info
    let adminName = '';
    if (adminId) {
      const admin = await User.findById(adminId);
      adminName = admin?.fullName || 'Admin';
    }

    // Update message
    if (status) {
      message.status = status;
      message.adminId = adminId;
      message.adminName = adminName;
    }
    if (adminResponse) {
      message.adminResponse = adminResponse;
    }
    if (priority) {
      message.priority = priority;
    }

    await message.save();

    const updatedMessage = await LiveSupportMessage.findById(id)
      .populate('userId', 'fullName email avatar')
      .populate('adminId', 'fullName email');

    res.json({
      success: true,
      message: 'Support message updated successfully',
      data: updatedMessage,
    });
  } catch (error: any) {
    console.error('Error updating support message:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update support message',
      error: error.message,
    });
  }
};

// Mark message as read
export const markMessageAsRead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const message = await LiveSupportMessage.findById(id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Support message not found',
      });
    }

    message.isRead = true;
    await message.save();

    res.json({
      success: true,
      message: 'Message marked as read',
    });
  } catch (error: any) {
    console.error('Error marking message as read:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark message as read',
      error: error.message,
    });
  }
};

// Get support statistics
export const getSupportStats = async (req: Request, res: Response) => {
  try {
    // Calculate support stats manually
    const totalMessages = await LiveSupportMessage.countDocuments();
    const unreadMessages = await LiveSupportMessage.countDocuments({ isRead: false });
    const pendingMessages = await LiveSupportMessage.countDocuments({ status: 'pending' });
    const resolvedMessages = await LiveSupportMessage.countDocuments({ status: 'resolved' });
    
    const stats = {
      totalMessages,
      unreadMessages,
      pendingMessages,
      resolvedMessages
    };

    // Get additional stats
    const urgentMessages = await LiveSupportMessage.countDocuments({ priority: 'urgent', status: { $ne: 'resolved' } });

    res.json({
      success: true,
      data: {
        total: totalMessages,
        unread: unreadMessages,
        pending: pendingMessages,
        urgent: urgentMessages,
        ...stats,
      },
    });
  } catch (error: any) {
    console.error('Error fetching support stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch support statistics',
      error: error.message,
    });
  }
};

// Get user's support messages
export const getUserSupportMessages = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const messages = await LiveSupportMessage.find({ userId })
      .populate('adminId', 'fullName email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await LiveSupportMessage.countDocuments({ userId });

    res.json({
      success: true,
      data: {
        messages,
        pagination: {
          currentPage: Number(page),
          totalPages: Math.ceil(total / Number(limit)),
          totalMessages: total,
          hasNext: skip + messages.length < total,
          hasPrev: Number(page) > 1,
        },
      },
    });
  } catch (error: any) {
    console.error('Error fetching user support messages:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user support messages',
      error: error.message,
    });
  }
};

// Delete support message (admin only)
export const deleteSupportMessage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const message = await LiveSupportMessage.findByIdAndDelete(id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Support message not found',
      });
    }

    res.json({
      success: true,
      message: 'Support message deleted successfully',
    });
  } catch (error: any) {
    console.error('Error deleting support message:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete support message',
      error: error.message,
    });
  }
};
