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
var database_1 = require("../config/database");
var BlogPost_1 = require("../models/BlogPost");
function createBlogTable() {
    return __awaiter(this, void 0, void 0, function () {
        var samplePosts, _i, samplePosts_1, postData, existingPost, blogPost, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 7, 8, 9]);
                    console.log('Connecting to database...');
                    return [4 /*yield*/, (0, database_1.connectDB)()];
                case 1:
                    _a.sent();
                    console.log('Creating sample blog posts...');
                    samplePosts = [
                        {
                            title: 'Getting Started with Modern Web Development',
                            content: "# Getting Started with Modern Web Development\n\nIn this comprehensive guide, we'll explore the latest trends and technologies in web development that are shaping the future of the internet.\n\n## Introduction\n\nWeb development has evolved significantly over the past few years. With the introduction of new frameworks, tools, and methodologies, developers now have more power than ever to create amazing user experiences.\n\n## Key Technologies\n\n### React\nReact has become the de facto standard for building user interfaces. Its component-based architecture makes it easy to build reusable and maintainable code.\n\n### Next.js\nNext.js builds on top of React to provide additional features like server-side rendering, static site generation, and API routes.\n\n### TypeScript\nTypeScript adds static typing to JavaScript, making it easier to catch errors during development and improving code quality.\n\n## Best Practices\n\n1. **Component Design**: Keep components small and focused on a single responsibility\n2. **State Management**: Use appropriate state management solutions for your application size\n3. **Performance**: Optimize for performance from the start\n4. **Testing**: Write tests for your components and business logic\n\n## Conclusion\n\nModern web development is exciting and constantly evolving. By staying up-to-date with the latest technologies and best practices, you can build amazing applications that provide great user experiences.",
                            excerpt: 'Learn about modern web development practices and tools that can help you build better applications.',
                            author: 'Admin User',
                            authorEmail: 'admin@example.com',
                            status: 'published',
                            tags: ['web development', 'javascript', 'react', 'typescript'],
                            category: 'Technology',
                            featuredImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop'
                        },
                        {
                            title: 'The Future of Digital Marketing',
                            content: "# The Future of Digital Marketing\n\nDigital marketing is evolving rapidly with new technologies and platforms emerging every day. In this article, we'll explore the trends that are shaping the future of digital marketing.\n\n## Current Trends\n\n### Artificial Intelligence\nAI is revolutionizing how marketers understand and engage with their audiences. From chatbots to predictive analytics, AI is making marketing more personalized and effective.\n\n### Video Marketing\nVideo content continues to dominate social media and search results. Short-form videos, live streaming, and interactive content are becoming increasingly important.\n\n### Voice Search Optimization\nWith the rise of smart speakers and voice assistants, optimizing for voice search is becoming crucial for businesses.\n\n## Emerging Technologies\n\n### Augmented Reality\nAR is creating new opportunities for immersive marketing experiences. From virtual try-ons to interactive advertisements, AR is changing how brands connect with consumers.\n\n### Blockchain and Web3\nThe decentralized web is opening up new possibilities for marketing, including NFTs, cryptocurrency payments, and decentralized social platforms.\n\n## Strategies for Success\n\n1. **Personalization**: Use data to create personalized experiences\n2. **Omnichannel**: Ensure consistent messaging across all touchpoints\n3. **Content Quality**: Focus on creating valuable, engaging content\n4. **Measurement**: Track and analyze performance metrics\n\n## Conclusion\n\nThe future of digital marketing is bright and full of opportunities. By embracing new technologies and focusing on customer experience, businesses can stay ahead of the competition.",
                            excerpt: 'Discover the latest trends and strategies in digital marketing for 2024.',
                            author: 'Admin User',
                            authorEmail: 'admin@example.com',
                            status: 'published',
                            tags: ['marketing', 'digital', 'strategy', 'ai'],
                            category: 'Business',
                            featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop'
                        },
                        {
                            title: 'Building Scalable Applications',
                            content: "# Building Scalable Applications\n\nWhen building applications that need to handle millions of users, scalability becomes crucial. In this guide, we'll explore the principles and practices of building scalable applications.\n\n## What is Scalability?\n\nScalability refers to the ability of a system to handle increased load by adding resources. There are two main types of scalability:\n\n### Vertical Scaling\nAdding more power to existing machines (CPU, RAM, storage).\n\n### Horizontal Scaling\nAdding more machines to handle increased load.\n\n## Key Principles\n\n### 1. Stateless Design\nDesign your application to be stateless so that any server can handle any request.\n\n### 2. Database Optimization\nOptimize your database queries and consider using caching strategies.\n\n### 3. Load Balancing\nDistribute traffic across multiple servers to prevent any single server from becoming overwhelmed.\n\n### 4. Caching\nImplement caching at multiple levels to reduce database load and improve response times.\n\n## Architecture Patterns\n\n### Microservices\nBreak your application into smaller, independent services that can be scaled individually.\n\n### Event-Driven Architecture\nUse events to decouple services and enable asynchronous processing.\n\n### CQRS (Command Query Responsibility Segregation)\nSeparate read and write operations to optimize for different use cases.\n\n## Monitoring and Observability\n\n### Metrics\nTrack key performance indicators like response time, throughput, and error rates.\n\n### Logging\nImplement comprehensive logging to help with debugging and monitoring.\n\n### Alerting\nSet up alerts for critical issues that require immediate attention.\n\n## Conclusion\n\nBuilding scalable applications requires careful planning and consideration of many factors. By following these principles and patterns, you can build applications that can grow with your business.",
                            excerpt: 'Learn about building scalable applications that can grow with your business.',
                            author: 'Admin User',
                            authorEmail: 'admin@example.com',
                            status: 'draft',
                            tags: ['scalability', 'architecture', 'performance', 'microservices'],
                            category: 'Technology',
                            featuredImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop'
                        }
                    ];
                    _i = 0, samplePosts_1 = samplePosts;
                    _a.label = 2;
                case 2:
                    if (!(_i < samplePosts_1.length)) return [3 /*break*/, 6];
                    postData = samplePosts_1[_i];
                    return [4 /*yield*/, BlogPost_1.default.findOne({ title: postData.title })];
                case 3:
                    existingPost = _a.sent();
                    if (!!existingPost) return [3 /*break*/, 5];
                    blogPost = new BlogPost_1.default(postData);
                    return [4 /*yield*/, blogPost.save()];
                case 4:
                    _a.sent();
                    console.log("Created sample post: ".concat(postData.title));
                    _a.label = 5;
                case 5:
                    _i++;
                    return [3 /*break*/, 2];
                case 6:
                    console.log('Sample blog posts created successfully!');
                    return [3 /*break*/, 9];
                case 7:
                    error_1 = _a.sent();
                    console.error('Error creating blog posts:', error_1);
                    return [3 /*break*/, 9];
                case 8:
                    process.exit(0);
                    return [7 /*endfinally*/];
                case 9: return [2 /*return*/];
            }
        });
    });
}
// Run the script if called directly
if (require.main === module) {
    createBlogTable();
}
exports.default = createBlogTable;
