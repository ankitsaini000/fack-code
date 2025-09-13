import { Request, Response } from 'express';

// Simple create contact info function
export const createContactInfo = async (req: Request, res: Response) => {
  try {
    const { name, mobileNumber, type } = req.body;

    // Basic validation
    if (!name || !mobileNumber) {
      return res.status(400).json({
        success: false,
        message: 'Name and mobile number are required'
      });
    }

    // For now, just return success without saving to database
    res.status(201).json({
      success: true,
      message: 'Contact information submitted successfully',
      data: {
        name,
        mobileNumber,
        type: type || 'schedule_call',
        status: 'pending',
        createdAt: new Date()
      }
    });

  } catch (error: any) {
    console.error('Error creating contact info:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
