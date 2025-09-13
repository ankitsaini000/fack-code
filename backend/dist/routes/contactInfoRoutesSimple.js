"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const contactInfoControllerSimple_1 = require("../controllers/contactInfoControllerSimple");
const router = express_1.default.Router();
// Test route
router.get('/test', (req, res) => {
    res.json({ message: 'ContactInfo routes are working!' });
});
// Simple POST route without validation
router.post('/', contactInfoControllerSimple_1.createContactInfo);
exports.default = router;
