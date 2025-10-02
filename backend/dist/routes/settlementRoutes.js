"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authMiddleware_1 = require("../middleware/authMiddleware");
const settlementController_1 = require("../controllers/settlementController");
const router = express_1.default.Router();
router.post('/', authMiddleware_1.protect, authMiddleware_1.adminOnly, settlementController_1.createSettlement);
router.get('/me/list', authMiddleware_1.protect, settlementController_1.listMySettlements);
router.post('/backfill', authMiddleware_1.protect, authMiddleware_1.adminOnly, settlementController_1.backfillSettlements);
router.get('/', authMiddleware_1.protect, authMiddleware_1.adminOnly, settlementController_1.listSettlements);
router.get('/:id', authMiddleware_1.protect, authMiddleware_1.adminOnly, settlementController_1.getSettlementById);
router.patch('/:id/status', authMiddleware_1.protect, authMiddleware_1.adminOnly, settlementController_1.markSettlementProcessed);
exports.default = router;
