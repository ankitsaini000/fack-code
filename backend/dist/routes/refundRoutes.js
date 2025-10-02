"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authMiddleware_1 = require("../middleware/authMiddleware");
const refundController_1 = require("../controllers/refundController");
const router = express_1.default.Router();
router.post('/', authMiddleware_1.protect, refundController_1.requestRefund);
router.get('/', authMiddleware_1.protect, authMiddleware_1.adminOnly, refundController_1.listRefunds);
router.get('/me/list', authMiddleware_1.protect, refundController_1.listMyRefunds);
router.patch('/:id/approve', authMiddleware_1.protect, authMiddleware_1.adminOnly, refundController_1.approveRefund);
router.patch('/:id/process', authMiddleware_1.protect, authMiddleware_1.adminOnly, refundController_1.processRefund);
exports.default = router;
