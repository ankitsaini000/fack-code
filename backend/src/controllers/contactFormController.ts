import { Request, Response } from 'express';
import ContactForm from '../models/ContactForm';
import { validationResult } from 'express-validator';

// Create a new contact form submission
export const createContactForm = async (req: Request, res: Response) => {
  try {
    console.log('Contact form received:', req.body);
    
    const { name, email, phone, category, subject, message } = req.body;
    
    // Simple validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: name, email, subject, message'
      });
    }

    // For now, just log the data and return success
    // TODO: Save to database when ContactForm model is working
    console.log('Contact form data to save:', {
      name: name?.trim(),
      email: email?.trim().toLowerCase(),
      phone: phone?.trim(),
      category: category || 'general',
      subject: subject?.trim(),
      message: message?.trim(),
      status: 'new',
      priority: category === 'security' ? 'high' : 'medium',
      createdAt: new Date()
    });

    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: {
        id: 'temp_' + Date.now(),
        name: name?.trim(),
        email: email?.trim().toLowerCase(),
        category: category || 'general',
        subject: subject?.trim(),
        status: 'new',
        priority: category === 'security' ? 'high' : 'medium',
        createdAt: new Date().toISOString()
      }
    });

  } catch (error: any) {
    console.error('Error creating contact form:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit contact form',
      error: error.message
    });
  }
};

// Get all contact form submissions (admin only)
export const getAllContactForms = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, status, category, priority } = req.query;
    
    const filter: any = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;

    const contactForms = await ContactForm.find(filter)
      .sort({ createdAt: -1 })
      .limit(Number(limit) * 1)
      .skip((Number(page) - 1) * Number(limit))
      .select('-__v');

    const total = await ContactForm.countDocuments(filter);

    res.json({
      success: true,
      data: contactForms,
      pagination: {
        current: Number(page),
        pages: Math.ceil(total / Number(limit)),
        total
      }
    });

  } catch (error: any) {
    console.error('Error fetching contact forms:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact forms',
      error: error.message
    });
  }
};

// Get contact form by ID
export const getContactFormById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const contactForm = await ContactForm.findById(id);
    
    if (!contactForm) {
      return res.status(404).json({
        success: false,
        message: 'Contact form not found'
      });
    }

    res.json({
      success: true,
      data: contactForm
    });

  } catch (error: any) {
    console.error('Error fetching contact form:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact form',
      error: error.message
    });
  }
};

// Update contact form status
export const updateContactFormStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, priority, assignedTo, response } = req.body;

    const updateData: any = {};
    if (status) updateData.status = status;
    if (priority) updateData.priority = priority;
    if (assignedTo) updateData.assignedTo = assignedTo;
    if (response) updateData.response = response;

    const contactForm = await ContactForm.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!contactForm) {
      return res.status(404).json({
        success: false,
        message: 'Contact form not found'
      });
    }

    res.json({
      success: true,
      message: 'Contact form updated successfully',
      data: contactForm
    });

  } catch (error: any) {
    console.error('Error updating contact form:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update contact form',
      error: error.message
    });
  }
};

// Delete contact form
export const deleteContactForm = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const contactForm = await ContactForm.findByIdAndDelete(id);
    
    if (!contactForm) {
      return res.status(404).json({
        success: false,
        message: 'Contact form not found'
      });
    }

    res.json({
      success: true,
      message: 'Contact form deleted successfully'
    });

  } catch (error: any) {
    console.error('Error deleting contact form:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete contact form',
      error: error.message
    });
  }
};

// Get contact form statistics
export const getContactFormStats = async (req: Request, res: Response) => {
  try {
    const stats = await ContactForm.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          new: { $sum: { $cond: [{ $eq: ['$status', 'new'] }, 1, 0] } },
          inProgress: { $sum: { $cond: [{ $eq: ['$status', 'in_progress'] }, 1, 0] } },
          resolved: { $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] } },
          closed: { $sum: { $cond: [{ $eq: ['$status', 'closed'] }, 1, 0] } }
        }
      }
    ]);

    const categoryStats = await ContactForm.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        overview: stats[0] || { total: 0, new: 0, inProgress: 0, resolved: 0, closed: 0 },
        byCategory: categoryStats
      }
    });

  } catch (error: any) {
    console.error('Error fetching contact form stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact form statistics',
      error: error.message
    });
  }
};
