# 🔍 Frontend Search Integration Guide

## Overview

This guide explains how to integrate the frontend with the new intelligent search system that provides search history tracking and personalized recommendations.

## 🚀 Quick Start

### 1. Update API Service

Update your `api.ts` file to use the new search endpoints:

```typescript
// Search creators with history tracking
export const searchCreators = async (params: SearchParams) => {
  const queryParams = new URLSearchParams();
  
  if (params.search) queryParams.append('search', params.search);
  if (params.category) queryParams.append('category', params.category);
  if (params.tags) params.tags.forEach(tag => queryParams.append('tags', tag));
  if (params.contentTypes) params.contentTypes.forEach(ct => queryParams.append('contentTypes', ct));
  if (params.platform) queryParams.append('platform', params.platform);
  if (params.priceMin) queryParams.append('priceMin', params.priceMin.toString());
  if (params.priceMax) queryParams.append('priceMax', params.priceMax.toString());
  if (params.followersMin) queryParams.append('followersMin', params.followersMin.toString());
  if (params.followersMax) queryParams.append('followersMax', params.followersMax.toString());
  if (params.rating) queryParams.append('rating', params.rating.toString());
  if (params.verifiedOnly) queryParams.append('verifiedOnly', params.verifiedOnly.toString());
  if (params.sortBy) queryParams.append('sortBy', params.sortBy);
  if (params.page) queryParams.append('page', params.page.toString());
  if (params.limit) queryParams.append('limit', params.limit.toString());

  const response = await fetch(`${API_BASE_URL}/creators/search?${queryParams.toString()}`, {
    headers: {
      'Authorization': `Bearer ${getToken()}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error('Search failed');
  }

  return response.json();
};

// Get search recommendations
export const getSearchRecommendations = async (limit: number = 6) => {
  const response = await fetch(`${API_BASE_URL}/search-history/recommendations?limit=${limit}`, {
    headers: {
      'Authorization': `Bearer ${getToken()}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error('Failed to get recommendations');
  }

  return response.json();
};

// Get recent searches
export const getRecentSearches = async (limit: number = 10) => {
  const response = await fetch(`${API_BASE_URL}/search-history/recent?limit=${limit}`, {
    headers: {
      'Authorization': `Bearer ${getToken()}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error('Failed to get recent searches');
  }

  return response.json();
};

// Save search to history
export const saveSearchHistory = async (searchData: SearchHistoryData) => {
  const response = await fetch(`${API_BASE_URL}/search-history`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${getToken()}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(searchData)
  });

  if (!response.ok) {
    throw new Error('Failed to save search history');
  }

  return response.json();
};
```

### 2. Define Types

```typescript
// Search parameters interface
interface SearchParams {
  search?: string;
  category?: string;
  tags?: string[];
  contentTypes?: string[];
  platform?: string;
  priceMin?: number;
  priceMax?: number;
  followersMin?: number;
  followersMax?: number;
  location?: {
    city?: string;
    state?: string;
    country?: string;
  };
  rating?: number;
  verifiedOnly?: boolean;
  sortBy?: 'relevance' | 'rating' | 'followers' | 'price';
  page?: number;
  limit?: number;
}

// Search history data interface
interface SearchHistoryData {
  query: string;
  searchType: 'text' | 'category' | 'tag' | 'contentType';
  filters?: any;
  resultsCount?: number;
  searchDuration?: number;
  scrollDepth?: number;
  filtersApplied?: number;
  searchSuccess?: {
    satisfaction: number;
    relevance: number;
    foundWhatLookingFor: boolean;
  };
  searchContext?: {
    searchIntent?: 'exploration' | 'specific' | 'comparison' | 'discovery';
  };
}
```

## 🎯 Search Implementation

### Basic Search Component

```typescript
import React, { useState, useEffect } from 'react';
import { searchCreators, saveSearchHistory } from '@/services/api';

const SearchComponent = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchStartTime, setSearchStartTime] = useState(0);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setSearchStartTime(Date.now());

    try {
      // Perform search
      const result = await searchCreators({
        search: searchQuery,
        limit: 20,
        sortBy: 'relevance'
      });

      setSearchResults(result.creators);

      // Calculate search duration
      const searchDuration = Date.now() - searchStartTime;

      // Save search to history
      await saveSearchHistory({
        query: searchQuery,
        searchType: 'text',
        resultsCount: result.pagination.total,
        searchDuration,
        searchSuccess: {
          satisfaction: result.creators.length > 0 ? 4 : 2,
          relevance: result.creators.length > 0 ? 4 : 2,
          foundWhatLookingFor: result.creators.length > 0
        },
        searchContext: {
          searchIntent: 'specific'
        }
      });

    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search creators..."
        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
      />
      <button onClick={handleSearch} disabled={loading}>
        {loading ? 'Searching...' : 'Search'}
      </button>

      {/* Display results */}
      <div className="search-results">
        {searchResults.map(creator => (
          <CreatorCard key={creator.id} creator={creator} />
        ))}
      </div>
    </div>
  );
};
```

### Advanced Search with Filters

```typescript
const AdvancedSearchComponent = () => {
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    tags: [],
    contentTypes: [],
    platform: '',
    priceMin: '',
    priceMax: '',
    followersMin: '',
    followersMax: '',
    rating: '',
    verifiedOnly: false
  });

  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAdvancedSearch = async () => {
    setLoading(true);
    const startTime = Date.now();

    try {
      // Build search parameters
      const searchParams: SearchParams = {
        ...filters,
        priceMin: filters.priceMin ? Number(filters.priceMin) : undefined,
        priceMax: filters.priceMax ? Number(filters.priceMax) : undefined,
        followersMin: filters.followersMin ? Number(filters.followersMin) : undefined,
        followersMax: filters.followersMax ? Number(filters.followersMax) : undefined,
        rating: filters.rating ? Number(filters.rating) : undefined,
        limit: 20
      };

      // Remove empty values
      Object.keys(searchParams).forEach(key => {
        if (searchParams[key] === '' || searchParams[key] === undefined) {
          delete searchParams[key];
        }
      });

      const result = await searchCreators(searchParams);
      setSearchResults(result.creators);

      // Save search history
      const searchDuration = Date.now() - startTime;
      const filtersApplied = Object.keys(filters).filter(key => 
        filters[key] !== '' && filters[key] !== false && 
        (Array.isArray(filters[key]) ? filters[key].length > 0 : true)
      ).length;

      await saveSearchHistory({
        query: filters.search || 'filtered_search',
        searchType: filters.search ? 'text' : 'category',
        filters: searchParams,
        resultsCount: result.pagination.total,
        searchDuration,
        filtersApplied,
        searchSuccess: {
          satisfaction: result.creators.length > 0 ? 4 : 2,
          relevance: result.creators.length > 0 ? 4 : 2,
          foundWhatLookingFor: result.creators.length > 0
        }
      });

    } catch (error) {
      console.error('Advanced search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="advanced-search">
      {/* Filter inputs */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search query"
          value={filters.search}
          onChange={(e) => setFilters({...filters, search: e.target.value})}
        />
        
        <select
          value={filters.category}
          onChange={(e) => setFilters({...filters, category: e.target.value})}
        >
          <option value="">All Categories</option>
          <option value="Fashion">Fashion</option>
          <option value="Beauty">Beauty</option>
          <option value="Tech">Tech</option>
          {/* Add more categories */}
        </select>

        {/* Add more filter inputs */}
      </div>

      <button onClick={handleAdvancedSearch} disabled={loading}>
        {loading ? 'Searching...' : 'Search'}
      </button>

      {/* Results display */}
      <SearchResults results={searchResults} />
    </div>
  );
};
```

## 🎯 Recommendations Integration

### Display Search-Based Recommendations

```typescript
import React, { useState, useEffect } from 'react';
import { getSearchRecommendations } from '@/services/api';

const SearchRecommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecommendations();
  }, []);

  const loadRecommendations = async () => {
    try {
      const result = await getSearchRecommendations(6);
      setRecommendations(result.data);
    } catch (error) {
      console.error('Failed to load recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading recommendations...</div>;
  }

  if (recommendations.length === 0) {
    return (
      <div className="no-recommendations">
        <p>No recommendations yet. Start searching to see personalized suggestions!</p>
      </div>
    );
  }

  return (
    <div className="search-recommendations">
      <h3>Recommended for You</h3>
      <div className="recommendations-grid">
        {recommendations.map(creator => (
          <CreatorCard key={creator.id} creator={creator} />
        ))}
      </div>
    </div>
  );
};
```

### Recent Searches Display

```typescript
import React, { useState, useEffect } from 'react';
import { getRecentSearches } from '@/services/api';

const RecentSearches = ({ onSearchSelect }: { onSearchSelect: (query: string) => void }) => {
  const [recentSearches, setRecentSearches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecentSearches();
  }, []);

  const loadRecentSearches = async () => {
    try {
      const result = await getRecentSearches(5);
      setRecentSearches(result.data);
    } catch (error) {
      console.error('Failed to load recent searches:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading recent searches...</div>;
  }

  return (
    <div className="recent-searches">
      <h4>Recent Searches</h4>
      <div className="search-tags">
        {recentSearches.map((search, index) => (
          <button
            key={index}
            className="search-tag"
            onClick={() => onSearchSelect(search.query)}
          >
            {search.query}
            <span className="search-date">
              {new Date(search.createdAt).toLocaleDateString()}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
```

## 📊 Analytics Integration

### Track User Behavior

```typescript
// Track creator clicks
const trackCreatorClick = async (creatorId: string, searchHistoryId: string) => {
  try {
    await fetch(`${API_BASE_URL}/search-history/${searchHistoryId}/click`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${getToken()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ creatorId })
    });
  } catch (error) {
    console.error('Failed to track click:', error);
  }
};

// Track scroll depth
const trackScrollDepth = (searchHistoryId: string) => {
  let maxScrollDepth = 0;
  
  const handleScroll = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;
    
    const scrollDepth = Math.round((scrollTop / (scrollHeight - clientHeight)) * 100);
    maxScrollDepth = Math.max(maxScrollDepth, scrollDepth);
  };

  window.addEventListener('scroll', handleScroll);

  // Cleanup function
  return () => {
    window.removeEventListener('scroll', handleScroll);
    
    // Update search history with scroll depth
    updateSearchScrollDepth(searchHistoryId, maxScrollDepth);
  };
};
```

## 🎨 UI Components

### Search History Section

```typescript
const SearchHistorySection = () => {
  const [searchHistory, setSearchHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div className="search-history-section">
      <button 
        className="history-toggle"
        onClick={() => setShowHistory(!showHistory)}
      >
        {showHistory ? 'Hide' : 'Show'} Search History
      </button>

      {showHistory && (
        <div className="search-history">
          <h4>Your Search History</h4>
          <div className="history-items">
            {searchHistory.map((item, index) => (
              <div key={index} className="history-item">
                <span className="query">{item.query}</span>
                <span className="type">{item.searchType}</span>
                <span className="date">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
                <span className="results">{item.resultsCount} results</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
```

## 🔧 Error Handling

### Graceful Fallbacks

```typescript
const SearchWithFallback = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [fallbackResults, setFallbackResults] = useState([]);
  const [error, setError] = useState(null);

  const performSearch = async (query: string) => {
    try {
      setError(null);
      const result = await searchCreators({ search: query, limit: 20 });
      setSearchResults(result.creators);
    } catch (error) {
      console.error('Search failed:', error);
      setError('Search failed. Showing trending creators instead.');
      
      // Fallback to trending creators
      try {
        const trending = await getTrendingCreators(20);
        setFallbackResults(trending);
      } catch (fallbackError) {
        setError('Unable to load any creators. Please try again later.');
      }
    }
  };

  return (
    <div>
      {error && <div className="error-message">{error}</div>}
      
      {searchResults.length > 0 && (
        <div className="search-results">
          <h3>Search Results</h3>
          {searchResults.map(creator => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      )}

      {fallbackResults.length > 0 && (
        <div className="fallback-results">
          <h3>Trending Creators</h3>
          {fallbackResults.map(creator => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      )}
    </div>
  );
};
```

## 📱 Mobile Considerations

### Responsive Search

```typescript
const MobileSearchComponent = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`mobile-search ${isExpanded ? 'expanded' : ''}`}>
      <div className="search-header">
        <input
          type="text"
          placeholder="Search creators..."
          onFocus={() => setIsExpanded(true)}
        />
        <button className="search-btn">🔍</button>
      </div>

      {isExpanded && (
        <div className="mobile-filters">
          {/* Collapsible filters for mobile */}
          <div className="filter-section">
            <h4>Categories</h4>
            {/* Category filters */}
          </div>
          
          <div className="filter-section">
            <h4>Price Range</h4>
            {/* Price filters */}
          </div>
        </div>
      )}
    </div>
  );
};
```

## 🚀 Performance Tips

### Optimize Search Performance

1. **Debounce Search Input**
```typescript
import { useDebounce } from '@/hooks/useDebounce';

const SearchComponent = () => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) {
      performSearch(debouncedQuery);
    }
  }, [debouncedQuery]);
};
```

2. **Lazy Load Results**
```typescript
const LazySearchResults = ({ results }) => {
  const [visibleCount, setVisibleCount] = useState(10);

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 10, results.length));
  };

  return (
    <div>
      {results.slice(0, visibleCount).map(creator => (
        <CreatorCard key={creator.id} creator={creator} />
      ))}
      
      {visibleCount < results.length && (
        <button onClick={loadMore}>Load More</button>
      )}
    </div>
  );
};
```

## 🔍 Testing

### Test Search Integration

```typescript
// Test search functionality
describe('Search Integration', () => {
  it('should perform search and save to history', async () => {
    const mockSearch = jest.fn();
    const mockSaveHistory = jest.fn();

    // Mock API calls
    jest.spyOn(api, 'searchCreators').mockImplementation(mockSearch);
    jest.spyOn(api, 'saveSearchHistory').mockImplementation(mockSaveHistory);

    // Perform search
    await performSearch('fashion');

    // Verify search was called
    expect(mockSearch).toHaveBeenCalledWith({
      search: 'fashion',
      limit: 20
    });

    // Verify history was saved
    expect(mockSaveHistory).toHaveBeenCalled();
  });
});
```

## 📚 Additional Resources

- [Backend Search System Documentation](../backend/SEARCH_SYSTEM_README.md)
- [API Endpoints Reference](../backend/SEARCH_SYSTEM_README.md#-api-endpoints)
- [Search History Schema](../backend/SEARCH_SYSTEM_README.md#-enhanced-searchhistory-schema)

---

**Happy searching! 🎉**
