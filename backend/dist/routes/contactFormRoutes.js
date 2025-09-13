"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const contactFormController_1 = require("../controllers/contactFormController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
// Public route - anyone can submit a contact form (simplified validation)
router.post('/', contactFormController_1.createContactForm);
// Protected routes - require authentication (admin only)
router.get('/', auth_1.protect, contactFormController_1.getAllContactForms);
router.get('/stats', auth_1.protect, contactFormController_1.getContactFormStats);
router.get('/:id', auth_1.protect, contactFormController_1.getContactFormById);
router.put('/:id', auth_1.protect, contactFormController_1.updateContactFormStatus);
router.delete('/:id', auth_1.protect, contactFormController_1.deleteContactForm);
exports.default = router;
