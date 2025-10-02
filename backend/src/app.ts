import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import routes from './routes';
import creatorVerificationRoutes from './routes/creatorVerificationRoutes';
import brandPreferenceRoutes from './routes/brandPreferenceRoutes';
import ollamaRoutes from './routes/ollamaRoutes';
import creatorBankAccountRoutes from './routes/creatorBankAccountRoutes';
import searchHistoryRoutes from './routes/searchHistoryRoutes';
import savedPromotionRoutes from './routes/savedPromotionRoutes';
import phoneAuthRoutes from './routes/phoneAuthRoutes';
import paymentVerificationRoutes from './routes/paymentVerificationRoutes';
import testRoutes from './routes/testRoutes';
import contactInfoRoutes from './routes/contactInfoRoutesMinimal';
import contactFormRoutes from './routes/contactFormRoutes';
import cancelRequestRoutes from './routes/cancelRequestRoutes';

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'https://row-eight-weld.vercel.app'],
  credentials: true,
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(morgan('dev'));

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api', routes);
app.use('/api/creator-verification', creatorVerificationRoutes);
app.use('/api/brand-preferences', brandPreferenceRoutes);
app.use('/api/ollama', ollamaRoutes);
app.use('/api/creator-bank-accounts', creatorBankAccountRoutes);
app.use('/api/search-history', searchHistoryRoutes);
app.use('/api/saved-promotions', savedPromotionRoutes);
app.use('/api/auth/phone', phoneAuthRoutes);
app.use('/api/payment-verifications', paymentVerificationRoutes);
app.use('/api/test', testRoutes);
app.use('/api/contact-info', contactInfoRoutes);
console.log('ContactInfo routes registered at /api/contact-info');

app.use('/api/contact-form', contactFormRoutes);
console.log('ContactForm routes registered at /api/contact-form');

app.use('/api/cancel-requests', cancelRequestRoutes);
console.log('CancelRequest routes registered at /api/cancel-requests');

export default app;