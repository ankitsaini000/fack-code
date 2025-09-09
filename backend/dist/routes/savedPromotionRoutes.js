"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const savedPromotionController_1 = require("../controllers/savedPromotionController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
// All routes require authentication
router.use(auth_1.isAuthenticated);
// Save a promotion
router.post('/save', savedPromotionController_1.savePromotion);
// Unsave a promotion
router.delete('/unsave/:promotionId', savedPromotionController_1.unsavePromotion);
// Get all saved promotions for the authenticated user
router.get('/', savedPromotionController_1.getSavedPromotions);
// Check if a specific promotion is saved by the user
router.get('/check/:promotionId', savedPromotionController_1.checkIfSaved);
exports.default = router;
