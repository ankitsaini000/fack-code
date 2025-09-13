"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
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
exports.default = router;
