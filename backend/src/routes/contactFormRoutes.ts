import express from 'express';
import {
  createContactForm,
  getAllContactForms,
  getContactFormById,
  updateContactFormStatus,
  deleteContactForm,
  getContactFormStats
} from '../controllers/contactFormController';
import { validateContactForm } from '../middleware/contactFormValidation';
import { protect } from '../middleware/auth';

const router = express.Router();

// Test route to verify contact form routes are working
router.get('/test', (req, res) => {
  console.log('🔍 Contact form test route hit');
  res.json({ message: 'Contact form routes are working!', timestamp: new Date().toISOString() });
});

// Public route - anyone can submit a contact form with validation
router.post('/', (req, res, next) => {
  console.log('🔍 Contact form POST route hit - no auth required');
  next();
}, validateContactForm, createContactForm);

// Protected routes - require authentication (admin only)
router.get('/', protect, getAllContactForms);
router.get('/stats', protect, getContactFormStats);
router.get('/:id', protect, getContactFormById);
router.put('/:id', protect, updateContactFormStatus);
router.delete('/:id', protect, deleteContactForm);

export default router;
