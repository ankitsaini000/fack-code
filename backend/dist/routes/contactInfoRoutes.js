"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const contactInfoController_1 = require("../controllers/contactInfoController");
const contactInfoValidation_1 = require("../middleware/contactInfoValidation");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
// Test route to verify this router is being loaded
router.get('/test', (req, res) => {
    res.json({ message: 'ContactInfo routes are working!' });
});
// Public routes (no authentication required)
router.post('/', contactInfoValidation_1.validateCreateContactInfo, contactInfoController_1.createContactInfo);
// Protected routes (authentication required)
router.get('/', auth_1.protect, contactInfoValidation_1.validateContactInfoQuery, contactInfoController_1.getAllContactInfo);
router.get('/stats', auth_1.protect, contactInfoController_1.getContactInfoStats);
router.get('/:id', auth_1.protect, contactInfoValidation_1.validateGetContactInfo, contactInfoController_1.getContactInfoById);
router.put('/:id', auth_1.protect, contactInfoValidation_1.validateUpdateContactInfo, contactInfoController_1.updateContactInfoStatus);
router.delete('/:id', auth_1.protect, contactInfoValidation_1.validateGetContactInfo, contactInfoController_1.deleteContactInfo);
exports.default = router;
