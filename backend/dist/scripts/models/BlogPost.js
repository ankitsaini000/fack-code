"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var BlogPostSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 200
    },
    content: {
        type: String,
        required: true
    },
    excerpt: {
        type: String,
        required: true,
        maxlength: 500
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    authorEmail: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    publishedAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['draft', 'published', 'archived'],
        default: 'draft'
    },
    tags: {
        type: [String],
        default: []
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    featuredImage: {
        type: String,
        default: null
    },
    readTime: {
        type: Number,
        default: 1,
        min: 1
    },
    views: {
        type: Number,
        default: 0,
        min: 0
    },
    likes: {
        type: Number,
        default: 0,
        min: 0
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        trim: true
    }
}, {
    timestamps: true
});
// Helper method to generate slug from title
BlogPostSchema.statics.generateSlug = function (title) {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim();
};
// Helper method to calculate read time
BlogPostSchema.statics.calculateReadTime = function (content) {
    var wordsPerMinute = 200;
    var wordCount = content.split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
};
// Pre-save middleware
BlogPostSchema.pre('save', function (next) {
    // Generate slug if not provided
    if (!this.slug) {
        this.slug = this.constructor.generateSlug(this.title);
    }
    // Calculate read time
    this.readTime = this.constructor.calculateReadTime(this.content);
    // Set publishedAt if status is published and not already set
    if (this.status === 'published' && !this.publishedAt) {
        this.publishedAt = new Date();
    }
    // Update updatedAt
    this.updatedAt = new Date();
    next();
});
// Ensure slug uniqueness
BlogPostSchema.pre('save', function (next) {
    return __awaiter(this, void 0, void 0, function () {
        var slug, counter;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!(this.isModified('title') || this.isNew)) return [3 /*break*/, 4];
                    slug = this.slug;
                    counter = 1;
                    _a.label = 1;
                case 1: return [4 /*yield*/, BlogPost.findOne({ slug: slug, _id: { $ne: this._id } })];
                case 2:
                    if (!_a.sent()) return [3 /*break*/, 3];
                    slug = "".concat(this.slug, "-").concat(counter);
                    counter++;
                    return [3 /*break*/, 1];
                case 3:
                    this.slug = slug;
                    _a.label = 4;
                case 4:
                    next();
                    return [2 /*return*/];
            }
        });
    });
});
// Index for better performance
BlogPostSchema.index({ slug: 1 });
BlogPostSchema.index({ status: 1 });
BlogPostSchema.index({ category: 1 });
BlogPostSchema.index({ publishedAt: -1 });
BlogPostSchema.index({ tags: 1 });
var BlogPost = mongoose_1.default.model('BlogPost', BlogPostSchema);
exports.default = BlogPost;
