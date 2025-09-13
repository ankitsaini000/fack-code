import { Request, Response } from 'express';
import ContactInfo, { IContactInfo } from '../models/ContactInfo';
import { validationResult } from 'express-validator';

// Create new contact info entry
export const createContactInfo = async (req: Request, res: Response) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, mobileNumber, email, type, message } = req.body;

    // Check if contact info already exists for this mobile number and type
    const existingContact = await ContactInfo.findOne({
      mobileNumber: mobileNumber.replace(/\s/g, ''),
      type,
      status: { $in: ['pending', 'contacted', 'scheduled'] }
    });

    if (existingContact) {
      return res.status(409).json({
        success: false,
        message: 'A request with this mobile number already exists for this type',
        data: {
          existingRequest: {
            id: existingContact._id,
            createdAt: existingContact.createdAt,
            status: existingContact.status
          }
        }
      });
    }

    // Create new contact info entry
    const contactInfo = new ContactInfo({
      name: name.trim(),
      mobileNumber: mobileNumber.replace(/\s/g, ''),
      email: email?.trim(),
      type: type || 'general_inquiry',
      message: message?.trim(),
      status: 'pending'
    });

    const savedContactInfo = await contactInfo.save();

    res.status(201).json({
      success: true,
      message: 'Contact information submitted successfully',
      data: {
        id: savedContactInfo._id,
        name: savedContactInfo.name,
        type: savedContactInfo.type,
        status: savedContactInfo.status,
        createdAt: savedContactInfo.createdAt
      }
    });

  } catch (error: any) {
    console.error('Error creating contact info:', error);
    
    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Contact information already exists',
        error: 'Duplicate entry'
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map((err: any) => ({
        field: err.path,
        message: err.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Get all contact info entries (admin only)
export const getAllContactInfo = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;
    
    const filter: any = {};
    
    // Filter by type if provided
    if (req.query.type) {
      filter.type = req.query.type;
    }
    
    // Filter by status if provided
    if (req.query.status) {
      filter.status = req.query.status;
    }
    
    // Search by name or mobile number
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search as string, 'i');
      filter.$or = [
        { name: searchRegex },
        { mobileNumber: searchRegex }
      ];
    }

    const contactInfoList = await ContactInfo.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v');

    const total = await ContactInfo.countDocuments(filter);

    res.json({
      success: true,
      data: {
        contactInfo: contactInfoList,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total,
          itemsPerPage: limit
        }
      }
    });

  } catch (error: any) {
    console.error('Error fetching contact info:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Get single contact info entry by ID
export const getContactInfoById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const contactInfo = await ContactInfo.findById(id);
    
    if (!contactInfo) {
      return res.status(404).json({
        success: false,
        message: 'Contact information not found'
      });
    }

    res.json({
      success: true,
      data: contactInfo
    });

  } catch (error: any) {
    console.error('Error fetching contact info:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Update contact info status
export const updateContactInfoStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, scheduledDate, notes } = req.body;

    const updateData: any = {};
    
    if (status) {
      updateData.status = status;
    }
    
    if (scheduledDate) {
      updateData.scheduledDate = new Date(scheduledDate);
    }
    
    if (notes) {
      updateData.notes = notes.trim();
    }

    const contactInfo = await ContactInfo.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!contactInfo) {
      return res.status(404).json({
        success: false,
        message: 'Contact information not found'
      });
    }

    res.json({
      success: true,
      message: 'Contact information updated successfully',
      data: contactInfo
    });

  } catch (error: any) {
    console.error('Error updating contact info:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Delete contact info entry
export const deleteContactInfo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const contactInfo = await ContactInfo.findByIdAndDelete(id);

    if (!contactInfo) {
      return res.status(404).json({
        success: false,
        message: 'Contact information not found'
      });
    }

    res.json({
      success: true,
      message: 'Contact information deleted successfully'
    });

  } catch (error: any) {
    console.error('Error deleting contact info:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};

// Get contact info statistics
export const getContactInfoStats = async (req: Request, res: Response) => {
  try {
    const stats = await ContactInfo.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          pending: {
            $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
          },
          contacted: {
            $sum: { $cond: [{ $eq: ['$status', 'contacted'] }, 1, 0] }
          },
          scheduled: {
            $sum: { $cond: [{ $eq: ['$status', 'scheduled'] }, 1, 0] }
          },
          completed: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          }
        }
      }
    ]);

    const typeStats = await ContactInfo.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        overall: stats[0] || {
          total: 0,
          pending: 0,
          contacted: 0,
          scheduled: 0,
          completed: 0
        },
        byType: typeStats
      }
    });

  } catch (error: any) {
    console.error('Error fetching contact info stats:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
  }
};
