"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const testController_1 = require("../controllers/testController");
const router = express_1.default.Router();
// Test routes (no auth required for testing)
router.get('/creator-status', testController_1.testCreatorStatus);
router.get('/search-test', testController_1.testSearchFunctionality);
router.get('/all-published-creators', testController_1.testAllPublishedCreators);
router.get('/debug-search', testController_1.testDebugSearch);
router.get('/basic-search', testController_1.testBasicSearch);
exports.default = router;
