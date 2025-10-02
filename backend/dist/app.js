"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const path_1 = __importDefault(require("path"));
const routes_1 = __importDefault(require("./routes"));
const creatorVerificationRoutes_1 = __importDefault(require("./routes/creatorVerificationRoutes"));
const brandPreferenceRoutes_1 = __importDefault(require("./routes/brandPreferenceRoutes"));
const ollamaRoutes_1 = __importDefault(require("./routes/ollamaRoutes"));
const creatorBankAccountRoutes_1 = __importDefault(require("./routes/creatorBankAccountRoutes"));
const searchHistoryRoutes_1 = __importDefault(require("./routes/searchHistoryRoutes"));
const savedPromotionRoutes_1 = __importDefault(require("./routes/savedPromotionRoutes"));
const phoneAuthRoutes_1 = __importDefault(require("./routes/phoneAuthRoutes"));
const paymentVerificationRoutes_1 = __importDefault(require("./routes/paymentVerificationRoutes"));
const testRoutes_1 = __importDefault(require("./routes/testRoutes"));
const contactInfoRoutesMinimal_1 = __importDefault(require("./routes/contactInfoRoutesMinimal"));
const contactFormRoutes_1 = __importDefault(require("./routes/contactFormRoutes"));
const cancelRequestRoutes_1 = __importDefault(require("./routes/cancelRequestRoutes"));
const app = (0, express_1.default)();
// Middleware
app.use((0, cors_1.default)({
    origin: ['http://localhost:3000', 'http://localhost:3001', 'https://row-eight-weld.vercel.app'],
    credentials: true,
}));
app.use(express_1.default.json({ limit: '50mb' }));
app.use(express_1.default.urlencoded({ limit: '50mb', extended: true }));
app.use((0, morgan_1.default)('dev'));
// Serve static files from the uploads directory
app.use('/uploads', express_1.default.static(path_1.default.join(__dirname, '../uploads')));
// Routes
app.use('/api', routes_1.default);
app.use('/api/creator-verification', creatorVerificationRoutes_1.default);
app.use('/api/brand-preferences', brandPreferenceRoutes_1.default);
app.use('/api/ollama', ollamaRoutes_1.default);
app.use('/api/creator-bank-accounts', creatorBankAccountRoutes_1.default);
app.use('/api/search-history', searchHistoryRoutes_1.default);
app.use('/api/saved-promotions', savedPromotionRoutes_1.default);
app.use('/api/auth/phone', phoneAuthRoutes_1.default);
app.use('/api/payment-verifications', paymentVerificationRoutes_1.default);
app.use('/api/test', testRoutes_1.default);
app.use('/api/contact-info', contactInfoRoutesMinimal_1.default);
console.log('ContactInfo routes registered at /api/contact-info');
app.use('/api/contact-form', contactFormRoutes_1.default);
console.log('ContactForm routes registered at /api/contact-form');
app.use('/api/cancel-requests', cancelRequestRoutes_1.default);
console.log('CancelRequest routes registered at /api/cancel-requests');
exports.default = app;
