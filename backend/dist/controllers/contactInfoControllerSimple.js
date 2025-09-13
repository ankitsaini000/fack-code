"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createContactInfo = void 0;
// Simple create contact info function
const createContactInfo = async (req, res) => {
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
    }
    catch (error) {
        console.error('Error creating contact info:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};
exports.createContactInfo = createContactInfo;
