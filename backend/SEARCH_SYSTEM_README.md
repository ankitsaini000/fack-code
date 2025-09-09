# 🔍 Intelligent Search System with Search History

## Overview

This backend implements a comprehensive search system that stores all user search history and provides intelligent recommendations based on search patterns, categories, tags, and user behavior.

## 🏗️ Architecture

### Core Components

1. **SearchHistory Model** - Enhanced schema for storing detailed search analytics
2. **SearchHistory Controller** - Intelligent search history management and recommendations
3. **Creator Search Endpoint** - Advanced creator search with history tracking
4. **Analytics & Insights** - Search pattern analysis and user behavior tracking

## 📊 Enhanced SearchHistory Schema

### Key Features
- **User & Session Tracking**: User ID, brand ID, session ID, device type
- **Search Context**: Query, search type, filters, results count
- **User Behavior**: Click tracking, view tracking, save tracking
- **Performance Metrics**: Search duration, scroll depth, filters applied
- **Success Metrics**: Satisfaction rating, relevance score, found what looking for
- **Search Intent**: Exploration, specific, comparison, discovery
- **Advanced Indexing**: Compound indexes, text indexes, TTL indexes

### Schema Fields
```typescript
{
  userId: ObjectId,           // User who performed search
  brandId: ObjectId,          // Brand ID if user is a brand
  query: String,              // Search query
  searchType: String,         // text, category, tag, contentType
  filters: {                  // Applied search filters
    category: String,
    tags: [String],
    contentTypes: [String],
    platform: String,
    priceMin: Number,
    priceMax: Number,
    followersMin: Number,
    followersMax: Number,
    location: {
      city: String,
      state: String,
      country: String
    },
    rating: Number,
    verifiedOnly: Boolean
  },
  resultsCount: Number,       // Number of results found
  clickedCreators: [ObjectId], // Creators clicked from results
  viewedCreators: [ObjectId],  // Creators viewed
  savedCreators: [ObjectId],   // Creators saved
  deviceType: String,         // mobile, desktop, tablet
  searchDuration: Number,     // Time spent on search
  scrollDepth: Number,        // How far user scrolled
  filtersApplied: Number,     // Number of filters used
  searchSuccess: {            // Search success metrics
    satisfaction: Number,      // 1-5 rating
    relevance: Number,        // 1-5 rating
    foundWhatLookingFor: Boolean
  },
  searchContext: {            // Search context
    previousSearches: [String],
    relatedQueries: [String],
    searchIntent: String      // exploration, specific, comparison, discovery
  }
}
```

## 🚀 API Endpoints

### Search History Management

#### `POST /api/search-history`
Save search to history with analytics
```json
{
  "query": "fashion influencer",
  "searchType": "text",
  "filters": {
    "category": "Fashion",
    "tags": ["influencer", "style"],
    "contentTypes": ["Instagram", "YouTube"]
  },
  "resultsCount": 15,
  "searchDuration": 2500,
  "scrollDepth": 75,
  "filtersApplied": 3,
  "searchSuccess": {
    "satisfaction": 4,
    "relevance": 4,
    "foundWhatLookingFor": true
  }
}
```

#### `GET /api/search-history`
Get user's search history with pagination
```
GET /api/search-history?page=1&limit=20&searchType=text
```

#### `GET /api/search-history/recent`
Get recent searches for recommendations
```
GET /api/search-history/recent?limit=10
```

#### `GET /api/search-history/recommendations`
Get intelligent recommendations based on search patterns
```
GET /api/search-history/recommendations?limit=6
```

#### `GET /api/search-history/similar`
Find similar searches based on current query
```
GET /api/search-history/similar?query=fashion&limit=5
```

#### `GET /api/search-history/insights`
Get search analytics and trends
```
GET /api/search-history/insights?days=30
```

#### `PUT /api/search-history/:id/click`
Track creator clicks from search results
```json
{
  "creatorId": "creator_object_id"
}
```

#### `DELETE /api/search-history`
Clear user's search history

### Creator Search

#### `GET /api/creators/search`
Advanced creator search with history tracking
```
GET /api/creators/search?search=fashion&category=Fashion&tags=influencer&limit=20&sortBy=relevance
```

**Query Parameters:**
- `search`: Text search query
- `category`: Category filter
- `tags`: Array of tags
- `contentTypes`: Array of content types
- `platform`: Social media platform
- `priceMin/priceMax`: Price range
- `followersMin/followersMax`: Follower range
- `location`: Location object
- `rating`: Minimum rating
- `verifiedOnly`: Boolean for verified creators
- `sortBy`: relevance, rating, followers, price
- `page`: Page number
- `limit`: Results per page

**Response:**
```json
{
  "success": true,
  "creators": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8,
    "hasMore": true
  },
  "searchInfo": {
    "query": "fashion",
    "filters": {...},
    "duration": 1250,
    "resultsFound": 150
  }
}
```

## 🧠 Intelligent Recommendations

### Recommendation Algorithm

1. **Pattern Analysis**: Analyzes user's search history for patterns
2. **Category Preference**: Identifies most searched categories
3. **Tag Analysis**: Finds commonly used tags and content types
4. **Success Tracking**: Prioritizes searches with high satisfaction
5. **Fallback Logic**: Provides trending creators if no patterns found

### Recommendation Flow
```
User Search History → Pattern Analysis → Category/Tag Matching → Creator Recommendations
                                    ↓
                              Fallback to Trending Creators
```

## 📈 Analytics & Insights

### Search Analytics
- **Search Statistics**: Daily search counts by type
- **Popular Searches**: Most frequent search queries
- **Search Type Distribution**: Breakdown by search type
- **Device Usage**: Search patterns by device type
- **Success Trends**: Satisfaction and relevance trends

### Brand Analytics (Brand Users Only)
- **Search Performance**: Results count, satisfaction scores
- **User Behavior**: Click-through rates, engagement
- **Trending Content**: Popular categories and tags
- **Search Insights**: User preferences and patterns

## 🔧 Technical Features

### Performance Optimization
- **Database Indexing**: Compound indexes for fast queries
- **Text Search**: Full-text search capabilities
- **Pagination**: Efficient result pagination
- **Caching**: Search result caching (future enhancement)

### Data Integrity
- **Validation**: Comprehensive input validation
- **Error Handling**: Graceful error handling and fallbacks
- **Transaction Safety**: Safe database operations
- **Data Cleanup**: TTL indexes for old data

### Security
- **Authentication**: JWT-based authentication required
- **Authorization**: User-specific data access
- **Input Sanitization**: Safe query parameter handling
- **Rate Limiting**: Search rate limiting (future enhancement)

## 🧪 Testing

### Test Script
Run the comprehensive test suite:
```bash
cd backend
node test-search-system.js
```

### Test Coverage
- ✅ Authentication and authorization
- ✅ Search history CRUD operations
- ✅ Search recommendations
- ✅ Creator search functionality
- ✅ Similar search detection
- ✅ Search insights and analytics
- ✅ Click tracking
- ✅ History management

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- MongoDB 5+
- Express.js
- JWT authentication

### Installation
1. Install dependencies: `npm install`
2. Set up environment variables
3. Start the server: `npm start`
4. Test the endpoints

### Environment Variables
```env
MONGODB_URI=mongodb://localhost:27017/your_database
JWT_SECRET=your_jwt_secret
PORT=5001
```

## 🔮 Future Enhancements

### Planned Features
- **Machine Learning**: Advanced recommendation algorithms
- **Search Suggestions**: Real-time search suggestions
- **Trending Searches**: Global trending search terms
- **Search Analytics Dashboard**: Visual analytics interface
- **A/B Testing**: Search algorithm optimization
- **Personalization**: User-specific search preferences

### Performance Improvements
- **Redis Caching**: Search result caching
- **Elasticsearch**: Advanced text search
- **CDN Integration**: Global search performance
- **Database Sharding**: Horizontal scaling

## 📝 API Documentation

### Authentication
All endpoints require JWT authentication:
```
Authorization: Bearer <jwt_token>
```

### Error Handling
Standard error response format:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Error details"
}
```

### Rate Limiting
- Search endpoints: 100 requests/minute
- History endpoints: 200 requests/minute
- Analytics endpoints: 50 requests/minute

## 🤝 Contributing

### Development Guidelines
1. Follow TypeScript best practices
2. Add comprehensive error handling
3. Include input validation
4. Write unit tests for new features
5. Update documentation

### Code Style
- Use async/await for asynchronous operations
- Implement proper error handling
- Add JSDoc comments for functions
- Follow ESLint configuration

## 📞 Support

For questions or issues:
1. Check the API documentation
2. Review error logs
3. Test with the provided test script
4. Contact the development team

---

**Built with ❤️ for intelligent search experiences**
