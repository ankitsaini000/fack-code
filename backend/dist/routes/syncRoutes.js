"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const syncController_1 = require("../controllers/syncController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
// All routes require authentication
router.use(authMiddleware_1.protect);
// Get sync status
router.get('/status', syncController_1.getSyncStatus);
// Sync all creators
router.post('/creators', syncController_1.syncAllCreators);
// Sync single creator
router.post('/creator/:id', syncController_1.syncSingleCreator);
exports.default = router;
