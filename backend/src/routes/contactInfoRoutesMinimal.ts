import express from 'express';

const router = express.Router();
console.log('ContactInfo routes file loaded');

// Minimal test route
router.get('/test', (req, res) => {
  res.json({ message: 'ContactInfo routes are working!' });
});

// Minimal POST route
router.post('/', (req, res) => {
  console.log('Contact info received:', req.body);
  res.status(201).json({
    success: true,
    message: 'Contact information submitted successfully',
    data: req.body
  });
});

export default router;
