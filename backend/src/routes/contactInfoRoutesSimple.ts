import express from 'express';
import { createContactInfo } from '../controllers/contactInfoControllerSimple';

const router = express.Router();

// Test route
router.get('/test', (req, res) => {
  res.json({ message: 'ContactInfo routes are working!' });
});

// Simple POST route without validation
router.post('/', createContactInfo);

export default router;
