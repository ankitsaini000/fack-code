"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const searchController_1 = require("../controllers/searchController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
// Public search routes
router.get('/creators', searchController_1.searchCreators);
router.get('/suggestions', searchController_1.getSearchSuggestions);
router.get('/trending', searchController_1.getTrendingSearches);
// Protected admin routes
router.post('/sync-all', authMiddleware_1.protect, searchController_1.syncAllCreators);
router.get('/stats', authMiddleware_1.protect, searchController_1.getSearchStats);
exports.default = router;
