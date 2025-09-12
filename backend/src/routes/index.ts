import { Router } from 'express';
import userRoutes from './userRoutes';
import authRoutes from './authRoutes';
import brandProfileRoutes from './brandProfileRoutes'; // Import the new brand profile routes
import brandRecommendationRoutes from './brandRecommendationRoutes'; // Import brand recommendation routes
import notificationRoutes from './notificationRoutes';
import reviewRoutes from './reviewRoutes';
import categoryRoutes from './categoryRoutes';
import { getBestCreatorMatchesForBrand } from '../controllers/matchingController';
import brandExperienceReviewRoutes from './brandExperienceReviewRoutes';
import eventTypeRoutes from './eventTypeRoutes';
import eventPricingRangeRoutes from './eventPricingRangeRoutes';
import statsRoutes from './statsRoutes';
import adminVerificationRoutes from './adminVerificationRoutes';
import adminResourcesRoutes from './adminResourcesRoutes';
import adminCaseStudiesRoutes from './adminCaseStudiesRoutes';
import adminSuccessStoriesRoutes from './adminSuccessStoriesRoutes';
import offerRoutes from './offers';
import socialMediaPreferenceRoutes from './socialMediaPreferenceRoutes';
import savedPromotionRoutes from './savedPromotionRoutes';
import forgotPasswordRoutes from './forgotPasswordRoutes';
import blogRoutes from './blogRoutes';
import blogImageRoutes from './blogImageRoutes';
import customQuoteRequestRoutes from './customQuoteRequestRoutes';
// import contactFormRoutes from './contactFormRoutes';
import ContactInfoSimple from '../models/ContactInfoSimple';
// @ts-ignore - importing JS file
const ContactForm = require('../models/ContactForm');
// Import other routes as needed

const router = Router();

router.use('/users', userRoutes);
router.use('/auth', authRoutes);
router.use('/brand-profiles', brandProfileRoutes); // Mount the new brand profile routes
router.use('/brand-recommendations', brandRecommendationRoutes); // Mount brand recommendation routes
router.use('/notifications', notificationRoutes);
router.use('/reviews', reviewRoutes);
router.use('/categories', categoryRoutes);
router.use('/brand-experience-reviews', brandExperienceReviewRoutes);
router.use('/event-types', eventTypeRoutes);
router.use('/event-pricing-ranges', eventPricingRangeRoutes);
router.use('/stats', statsRoutes);
router.use('/admin', adminVerificationRoutes);
router.use('/admin/resources', adminResourcesRoutes);
router.use('/admin/case-studies', adminCaseStudiesRoutes);
router.use('/admin/success-stories', adminSuccessStoriesRoutes);
router.use('/offers', offerRoutes);
router.use('/social-media-preferences', socialMediaPreferenceRoutes);
router.use('/saved-promotions', savedPromotionRoutes);
router.use('/forgot-password', forgotPasswordRoutes);
router.use('/blog', blogRoutes);
router.use('/blog-images', blogImageRoutes);
router.use('/custom-quotes', customQuoteRequestRoutes);
// router.use('/contact-form', contactFormRoutes);
// Use other routes as needed

// Add matching endpoint (remove '/api' prefix)
router.get('/match/brand/:brandId', getBestCreatorMatchesForBrand);

// ContactInfo routes (direct addition for immediate testing)
router.get('/contact-info/test', (req, res) => {
  res.json({ message: 'ContactInfo routes are working!' });
});

router.post('/contact-info', async (req, res) => {
  try {
    console.log('Contact info received:', req.body);
    
    const { name, mobileNumber, email, type, message } = req.body;
    
    // Create new contact info entry
    const contactInfo = new ContactInfoSimple({
      name: name?.trim(),
      mobileNumber: mobileNumber?.trim(),
      email: email?.trim(),
      type: type || 'schedule_call',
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
        mobileNumber: savedContactInfo.mobileNumber,
        type: savedContactInfo.type,
        status: savedContactInfo.status,
        createdAt: savedContactInfo.createdAt
      }
    });
    
  } catch (error: any) {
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
    
    // Create new contact form entry and save to database
    const contactForm = new ContactForm({
      name: name?.trim(),
      email: email?.trim().toLowerCase(),
      phone: phone?.trim(),
      category: category || 'general',
      subject: subject?.trim(),
      message: message?.trim(),
      status: 'new',
      priority: category === 'security' ? 'high' : 'medium'
    });

    const savedContactForm = await contactForm.save();

    console.log('Contact form saved successfully to database:', savedContactForm._id);
    
    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: {
        id: savedContactForm._id,
        name: savedContactForm.name,
        email: savedContactForm.email,
        category: savedContactForm.category,
        subject: savedContactForm.subject,
        status: savedContactForm.status,
        priority: savedContactForm.priority,
        createdAt: savedContactForm.createdAt
      }
    });
    
  } catch (error: any) {
    console.error('Error processing contact form:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process contact form',
      error: error.message
    });
  }
});

export default router;