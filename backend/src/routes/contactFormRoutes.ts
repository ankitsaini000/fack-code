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

// Public route - anyone can submit a contact form (simplified validation)
router.post('/', createContactForm);

// Protected routes - require authentication (admin only)
router.get('/', protect, getAllContactForms);
router.get('/stats', protect, getContactFormStats);
router.get('/:id', protect, getContactFormById);
router.put('/:id', protect, updateContactFormStatus);
router.delete('/:id', protect, deleteContactForm);

export default router;
