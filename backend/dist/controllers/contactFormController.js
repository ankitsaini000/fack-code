"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getContactFormStats = exports.deleteContactForm = exports.updateContactFormStatus = exports.getContactFormById = exports.getAllContactForms = exports.createContactForm = void 0;
const ContactForm_1 = __importDefault(require("../models/ContactForm"));
// Create a new contact form submission
const createContactForm = async (req, res) => {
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
            name: name === null || name === void 0 ? void 0 : name.trim(),
            email: email === null || email === void 0 ? void 0 : email.trim().toLowerCase(),
            phone: phone === null || phone === void 0 ? void 0 : phone.trim(),
            category: category || 'general',
            subject: subject === null || subject === void 0 ? void 0 : subject.trim(),
            message: message === null || message === void 0 ? void 0 : message.trim(),
            status: 'new',
            priority: category === 'security' ? 'high' : 'medium',
            createdAt: new Date()
        });
        res.status(201).json({
            success: true,
            message: 'Contact form submitted successfully',
            data: {
                id: 'temp_' + Date.now(),
                name: name === null || name === void 0 ? void 0 : name.trim(),
                email: email === null || email === void 0 ? void 0 : email.trim().toLowerCase(),
                category: category || 'general',
                subject: subject === null || subject === void 0 ? void 0 : subject.trim(),
                status: 'new',
                priority: category === 'security' ? 'high' : 'medium',
                createdAt: new Date().toISOString()
            }
        });
    }
    catch (error) {
        console.error('Error creating contact form:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to submit contact form',
            error: error.message
        });
    }
};
exports.createContactForm = createContactForm;
// Get all contact form submissions (admin only)
const getAllContactForms = async (req, res) => {
    try {
        const { page = 1, limit = 10, status, category, priority } = req.query;
        const filter = {};
        if (status)
            filter.status = status;
        if (category)
            filter.category = category;
        if (priority)
            filter.priority = priority;
        const contactForms = await ContactForm_1.default.find(filter)
            .sort({ createdAt: -1 })
            .limit(Number(limit) * 1)
            .skip((Number(page) - 1) * Number(limit))
            .select('-__v');
        const total = await ContactForm_1.default.countDocuments(filter);
        res.json({
            success: true,
            data: contactForms,
            pagination: {
                current: Number(page),
                pages: Math.ceil(total / Number(limit)),
                total
            }
        });
    }
    catch (error) {
        console.error('Error fetching contact forms:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch contact forms',
            error: error.message
        });
    }
};
exports.getAllContactForms = getAllContactForms;
// Get contact form by ID
const getContactFormById = async (req, res) => {
    try {
        const { id } = req.params;
        const contactForm = await ContactForm_1.default.findById(id);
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
    }
    catch (error) {
        console.error('Error fetching contact form:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch contact form',
            error: error.message
        });
    }
};
exports.getContactFormById = getContactFormById;
// Update contact form status
const updateContactFormStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, priority, assignedTo, response } = req.body;
        const updateData = {};
        if (status)
            updateData.status = status;
        if (priority)
            updateData.priority = priority;
        if (assignedTo)
            updateData.assignedTo = assignedTo;
        if (response)
            updateData.response = response;
        const contactForm = await ContactForm_1.default.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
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
    }
    catch (error) {
        console.error('Error updating contact form:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update contact form',
            error: error.message
        });
    }
};
exports.updateContactFormStatus = updateContactFormStatus;
// Delete contact form
const deleteContactForm = async (req, res) => {
    try {
        const { id } = req.params;
        const contactForm = await ContactForm_1.default.findByIdAndDelete(id);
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
    }
    catch (error) {
        console.error('Error deleting contact form:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete contact form',
            error: error.message
        });
    }
};
exports.deleteContactForm = deleteContactForm;
// Get contact form statistics
const getContactFormStats = async (req, res) => {
    try {
        const stats = await ContactForm_1.default.aggregate([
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
        const categoryStats = await ContactForm_1.default.aggregate([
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
    }
    catch (error) {
        console.error('Error fetching contact form stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch contact form statistics',
            error: error.message
        });
    }
};
exports.getContactFormStats = getContactFormStats;
