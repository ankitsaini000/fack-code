"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userRoutes_1 = __importDefault(require("./userRoutes"));
const authRoutes_1 = __importDefault(require("./authRoutes"));
const brandProfileRoutes_1 = __importDefault(require("./brandProfileRoutes")); // Import the new brand profile routes
const brandRecommendationRoutes_1 = __importDefault(require("./brandRecommendationRoutes")); // Import brand recommendation routes
const notificationRoutes_1 = __importDefault(require("./notificationRoutes"));
const reviewRoutes_1 = __importDefault(require("./reviewRoutes"));
const categoryRoutes_1 = __importDefault(require("./categoryRoutes"));
const matchingController_1 = require("../controllers/matchingController");
const brandExperienceReviewRoutes_1 = __importDefault(require("./brandExperienceReviewRoutes"));
const eventTypeRoutes_1 = __importDefault(require("./eventTypeRoutes"));
const eventPricingRangeRoutes_1 = __importDefault(require("./eventPricingRangeRoutes"));
const statsRoutes_1 = __importDefault(require("./statsRoutes"));
const adminVerificationRoutes_1 = __importDefault(require("./adminVerificationRoutes"));
const adminResourcesRoutes_1 = __importDefault(require("./adminResourcesRoutes"));
const adminCaseStudiesRoutes_1 = __importDefault(require("./adminCaseStudiesRoutes"));
const adminSuccessStoriesRoutes_1 = __importDefault(require("./adminSuccessStoriesRoutes"));
const offers_1 = __importDefault(require("./offers"));
const socialMediaPreferenceRoutes_1 = __importDefault(require("./socialMediaPreferenceRoutes"));
const savedPromotionRoutes_1 = __importDefault(require("./savedPromotionRoutes"));
const forgotPasswordRoutes_1 = __importDefault(require("./forgotPasswordRoutes"));
const blogRoutes_1 = __importDefault(require("./blogRoutes"));
const blogImageRoutes_1 = __importDefault(require("./blogImageRoutes"));
const customQuoteRequestRoutes_1 = __importDefault(require("./customQuoteRequestRoutes"));
const contactFormRoutes_1 = __importDefault(require("./contactFormRoutes"));
const liveSupportRoutes_1 = __importDefault(require("./liveSupportRoutes"));
const cancelRequestRoutes_1 = __importDefault(require("./cancelRequestRoutes"));
const workSubmissionRoutes_1 = __importDefault(require("./workSubmissionRoutes"));
const creatorBankAccountRoutes_1 = __importDefault(require("./creatorBankAccountRoutes"));
const paymentRoutes_1 = __importDefault(require("./paymentRoutes"));
const settlementRoutes_1 = __importDefault(require("./settlementRoutes"));
const refundRoutes_1 = __importDefault(require("./refundRoutes"));
const ContactInfoSimple_1 = __importDefault(require("../models/ContactInfoSimple"));
// Import other routes as needed
const router = (0, express_1.Router)();
router.use('/users', userRoutes_1.default);
router.use('/auth', authRoutes_1.default);
router.use('/brand-profiles', brandProfileRoutes_1.default); // Mount the new brand profile routes
router.use('/brand-recommendations', brandRecommendationRoutes_1.default); // Mount brand recommendation routes
router.use('/notifications', notificationRoutes_1.default);
router.use('/reviews', reviewRoutes_1.default);
router.use('/categories', categoryRoutes_1.default);
router.use('/brand-experience-reviews', brandExperienceReviewRoutes_1.default);
router.use('/event-types', eventTypeRoutes_1.default);
router.use('/event-pricing-ranges', eventPricingRangeRoutes_1.default);
router.use('/stats', statsRoutes_1.default);
router.use('/admin', adminVerificationRoutes_1.default);
router.use('/admin/resources', adminResourcesRoutes_1.default);
router.use('/admin/case-studies', adminCaseStudiesRoutes_1.default);
router.use('/admin/success-stories', adminSuccessStoriesRoutes_1.default);
router.use('/offers', offers_1.default);
router.use('/social-media-preferences', socialMediaPreferenceRoutes_1.default);
router.use('/saved-promotions', savedPromotionRoutes_1.default);
router.use('/forgot-password', forgotPasswordRoutes_1.default);
router.use('/blog', blogRoutes_1.default);
router.use('/blog-images', blogImageRoutes_1.default);
router.use('/custom-quotes', customQuoteRequestRoutes_1.default);
router.use('/contact-form', contactFormRoutes_1.default);
router.use('/live-support', liveSupportRoutes_1.default);
router.use('/cancel-requests', cancelRequestRoutes_1.default);
router.use('/work-submissions', workSubmissionRoutes_1.default);
router.use('/creator-bank-accounts', creatorBankAccountRoutes_1.default);
router.use('/payments', paymentRoutes_1.default);
router.use('/settlements', settlementRoutes_1.default);
router.use('/refunds', refundRoutes_1.default);
// Use other routes as needed
// Add matching endpoint (remove '/api' prefix)
router.get('/match/brand/:brandId', matchingController_1.getBestCreatorMatchesForBrand);
// ContactInfo routes (direct addition for immediate testing)
router.get('/contact-info/test', (req, res) => {
    res.json({ message: 'ContactInfo routes are working!' });
});
router.post('/contact-info', async (req, res) => {
    try {
        console.log('Contact info received:', req.body);
        const { name, mobileNumber, email, type, message } = req.body;
        // Create new contact info entry
        const contactInfo = new ContactInfoSimple_1.default({
            name: name === null || name === void 0 ? void 0 : name.trim(),
            mobileNumber: mobileNumber === null || mobileNumber === void 0 ? void 0 : mobileNumber.trim(),
            email: email === null || email === void 0 ? void 0 : email.trim(),
            type: type || 'schedule_call',
            message: message === null || message === void 0 ? void 0 : message.trim(),
            status: 'pending'
        });
        const savedContactInfo = await contactInfo.save();
        res.status(201).json({
            success: true,
            message: 'Contact information submitted successfully',
            data: {
                id: savedContactInfo._id,
                name: savedContactInfo.name,
                mobileNumber: savedContactInfo.mobileNumber,
                type: savedContactInfo.type,
                status: savedContactInfo.status,
                createdAt: savedContactInfo.createdAt
            }
        });
    }
    catch (error) {
        console.error('Error saving contact info:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to save contact information',
            error: error.message
        });
    }
});
// Contact Form routes (direct addition for immediate testing)
router.get('/contact-form/test', (req, res) => {
    res.json({ message: 'Contact Form routes are working!' });
});
router.post('/contact-form', async (req, res) => {
    try {
        console.log('Contact form received:', req.body);
        const { name, email, phone, category, subject, message } = req.body;
        // Basic validation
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
        console.error('Error processing contact form:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to process contact form',
            error: error.message
        });
    }
});
exports.default = router;
