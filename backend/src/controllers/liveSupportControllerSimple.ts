import { Request, Response } from 'express';
import LiveSupportMessage from '../models/LiveSupportMessage';

// Simple validation middleware without express-validator
export const validateLiveSupportMessage = (req: Request, res: Response, next: any) => {
  const { userName, userEmail, userRole, message } = req.body;
  
  if (!userName || !userEmail || !userRole || !message) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: userName, userEmail, userRole, message'
    });
  }
  
  if (message.length < 10 || message.length > 5000) {
    return res.status(400).json({
      success: false,
      message: 'Message must be between 10 and 5000 characters'
    });
  }
  
  const validRoles = ['client', 'creator', 'admin', 'brand'];
  if (!validRoles.includes(userRole)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid user role'
    });
  }
  
  next();
};

// Create a new support message
export const createSupportMessage = async (req: Request, res: Response) => {
  try {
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
    const { page = 1, limit = 10, status, priority, category } = req.query;
    
    const filter: any = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    
    const skip = (Number(page) - 1) * Number(limit);
    
    const messages = await LiveSupportMessage.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('userId', 'name email')
      .populate('adminId', 'name email');
    
    const total = await LiveSupportMessage.countDocuments(filter);
    
    res.json({
      success: true,
      data: {
        messages,
        pagination: {
          current: Number(page),
          pages: Math.ceil(total / Number(limit)),
          total,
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
      .populate('userId', 'name email')
      .populate('adminId', 'name email');
    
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

// Update support message
export const updateSupportMessage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, adminResponse, adminId, adminName } = req.body;
    
    const message = await LiveSupportMessage.findById(id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Support message not found',
      });
    }
    
    if (status) message.status = status;
    if (adminResponse) message.adminResponse = adminResponse;
    if (adminId) message.adminId = adminId;
    if (adminName) message.adminName = adminName;
    
    if (status === 'resolved' || status === 'closed') {
      message.resolvedAt = new Date();
    }
    
    const updatedMessage = await message.save();
    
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
    message.readAt = new Date();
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
    
    res.json({
      success: true,
      data: stats,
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
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));
    
    const total = await LiveSupportMessage.countDocuments({ userId });
    
    res.json({
      success: true,
      data: {
        messages,
        pagination: {
          current: Number(page),
          pages: Math.ceil(total / Number(limit)),
          total,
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

// Delete support message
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
