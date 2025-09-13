"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const liveSupportController_1 = require("../controllers/liveSupportController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Public routes (for users to submit support messages)
router.post('/submit', liveSupportController_1.validateLiveSupportMessage, liveSupportController_1.createSupportMessage);
// Protected routes (require authentication)
router.get('/user/:userId', auth_1.protect, liveSupportController_1.getUserSupportMessages);
// Admin routes (require admin authentication)
router.get('/admin/all', auth_1.protect, liveSupportController_1.getAllSupportMessages);
router.get('/admin/stats', auth_1.protect, liveSupportController_1.getSupportStats);
router.get('/admin/:id', auth_1.protect, liveSupportController_1.getSupportMessageById);
router.put('/admin/:id', auth_1.protect, liveSupportController_1.updateSupportMessage);
router.patch('/admin/:id/read', auth_1.protect, liveSupportController_1.markMessageAsRead);
router.delete('/admin/:id', auth_1.protect, liveSupportController_1.deleteSupportMessage);
exports.default = router;
