"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const testController_1 = require("../controllers/testController");
const router = express_1.default.Router();
// Test routes (no auth required for testing)
router.get('/search-status', testController_1.testSearchStatus);
router.post('/sync-creators', testController_1.testSyncCreators);
exports.default = router;
