"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const SettlementSchema = new mongoose_1.Schema({
    payment: { type: mongoose_1.default.Schema.Types.ObjectId, ref: 'Payment', required: true, index: true },
    order: { type: mongoose_1.default.Schema.Types.ObjectId, ref: 'Order', required: true, index: true },
    creator: { type: mongoose_1.default.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    amountGross: { type: Number, required: true },
    platformFee: { type: Number, required: true, default: 0 },
    amountNet: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    status: { type: String, enum: ['pending', 'processing', 'settled', 'failed'], default: 'pending', index: true },
    holdDays: { type: Number, default: 14 },
    holdUntil: { type: Date },
    holdReason: { type: String, default: 'Platform security hold' },
    settledAt: { type: Date },
    settlementRef: { type: String },
    notes: { type: String }
}, { timestamps: true });
SettlementSchema.index({ creator: 1, status: 1, createdAt: -1 });
const Settlement = mongoose_1.default.model('Settlement', SettlementSchema);
exports.default = Settlement;
