// const API_BASE_URL = 'http://localhost:5001/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  authorEmail: string;
  publishedAt: string;
  updatedAt: string;
  status: 'draft' | 'published' | 'archived';
  tags: string[];
  category: string;
  featuredImage?: string;
  readTime: number;
  views: number;
  likes: number;
  slug: string;
}

export interface BlogStats {
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  totalViews: number;
  totalLikes: number;
  popularTags: { tag: string; count: number }[];
  recentPosts: BlogPost[];
}

export interface BlogResponse {
  success: boolean;
  data: BlogPost[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    currentPage?: number;
    totalPosts?: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
  };
}

export interface SingleBlogResponse {
  success: boolean;
  data: BlogPost;
  message?: string;
}

export interface BlogStatsResponse {
  success: boolean;
  data: BlogStats;
}

// Get all published blog posts (public)
export const getPublishedBlogPosts = async (
  page: number = 1,
  limit: number = 10,
  category?: string,
  search?: string
): Promise<BlogResponse> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      status: 'published'
    });

    if (category && category !== 'all') {
      params.append('category', category);
    }

    if (search) {
      params.append('search', search);
    }

    // Try public endpoint first, fallback to admin endpoint, then mock data
    let response;
    try {
      response = await fetch(`${API_BASE_URL}/blog/public?${params}`);
      
      if (!response.ok && response.status === 404) {
        console.log('Public endpoint not available, trying admin endpoint...');
        response = await fetch(`${API_BASE_URL}/blog?${params}`);
      }
      
      if (!response.ok && response.status === 404) {
        console.log('Admin endpoint not available, using mock data...');
        return getMockBlogPosts(page, limit, category, search);
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (fetchError) {
      console.log('Network error, using mock data...');
      return getMockBlogPosts(page, limit, category, search);
    }
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    console.log('Falling back to mock data...');
    return getMockBlogPosts(page, limit, category, search);
  }
};

// Mock blog posts for when backend is not available
const getMockBlogPosts = (
  page: number = 1,
  limit: number = 10,
  category?: string,
  search?: string
): BlogResponse => {
  const mockPosts: BlogPost[] = [
    {
      id: '1',
      title: 'Getting Started with Modern Web Development',
      content: 'In this comprehensive guide, we\'ll explore the latest trends and technologies in web development...',
      excerpt: 'Learn about modern web development practices and tools that can help you build better applications.',
      author: 'Admin User',
      authorEmail: 'admin@example.com',
      publishedAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
      status: 'published',
      tags: ['web development', 'javascript', 'react', 'typescript'],
      category: 'Technology',
      readTime: 5,
      views: 1250,
      likes: 45,
      slug: 'getting-started-modern-web-development',
      featuredImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop'
    },
    {
      id: '2',
      title: 'The Future of Digital Marketing',
      content: 'Digital marketing is evolving rapidly with new technologies and platforms emerging every day...',
      excerpt: 'Discover the latest trends and strategies in digital marketing for 2024.',
      author: 'Admin User',
      authorEmail: 'admin@example.com',
      publishedAt: '2024-01-10T14:30:00Z',
      updatedAt: '2024-01-10T14:30:00Z',
      status: 'published',
      tags: ['marketing', 'digital', 'strategy', 'ai'],
      category: 'Business',
      readTime: 8,
      views: 890,
      likes: 32,
      slug: 'future-digital-marketing',
      featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop'
    },
    {
      id: '3',
      title: 'Building Scalable Applications',
      content: 'When building applications that need to handle millions of users, scalability becomes crucial...',
      excerpt: 'Learn about building scalable applications that can grow with your business.',
      author: 'Admin User',
      authorEmail: 'admin@example.com',
      publishedAt: '2024-01-20T09:00:00Z',
      updatedAt: '2024-01-20T09:00:00Z',
      status: 'published',
      tags: ['scalability', 'architecture', 'performance', 'microservices'],
      category: 'Technology',
      readTime: 12,
      views: 650,
      likes: 28,
      slug: 'building-scalable-applications',
      featuredImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop'
    },
    {
      id: '4',
      title: 'The Art of User Experience Design',
      content: 'Creating exceptional user experiences requires understanding both psychology and technology...',
      excerpt: 'Explore the principles of UX design and how to create interfaces that users love.',
      author: 'Admin User',
      authorEmail: 'admin@example.com',
      publishedAt: '2024-01-25T11:00:00Z',
      updatedAt: '2024-01-25T11:00:00Z',
      status: 'published',
      tags: ['ux design', 'ui', 'user experience', 'design'],
      category: 'Design',
      readTime: 7,
      views: 420,
      likes: 18,
      slug: 'art-of-user-experience-design',
      featuredImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=400&fit=crop'
    },
    {
      id: '5',
      title: 'Mobile App Development Trends 2024',
      content: 'The mobile app development landscape is constantly evolving with new frameworks and technologies...',
      excerpt: 'Stay ahead with the latest trends in mobile app development for 2024.',
      author: 'Admin User',
      authorEmail: 'admin@example.com',
      publishedAt: '2024-01-30T15:00:00Z',
      updatedAt: '2024-01-30T15:00:00Z',
      status: 'published',
      tags: ['mobile', 'app development', 'react native', 'flutter'],
      category: 'Technology',
      readTime: 9,
      views: 780,
      likes: 35,
      slug: 'mobile-app-development-trends-2024',
      featuredImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop'
    },
    {
      id: '6',
      title: 'Content Marketing Strategies That Work',
      content: 'Content marketing has become the backbone of digital marketing strategies...',
      excerpt: 'Learn proven content marketing strategies that drive engagement and conversions.',
      author: 'Admin User',
      authorEmail: 'admin@example.com',
      publishedAt: '2024-02-05T09:00:00Z',
      updatedAt: '2024-02-05T09:00:00Z',
      status: 'published',
      tags: ['content marketing', 'seo', 'strategy', 'engagement'],
      category: 'Marketing',
      readTime: 6,
      views: 920,
      likes: 42,
      slug: 'content-marketing-strategies-that-work',
      featuredImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop'
    }
  ];

  // Filter by category
  let filteredPosts = mockPosts;
  if (category && category !== 'all') {
    filteredPosts = filteredPosts.filter(post => post.category === category);
  }

  // Filter by search
  if (search) {
    const searchLower = search.toLowerCase();
    filteredPosts = filteredPosts.filter(post =>
      post.title.toLowerCase().includes(searchLower) ||
      post.excerpt.toLowerCase().includes(searchLower) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredPosts.length / limit);

  return {
    success: true,
    data: paginatedPosts,
    pagination: {
      total: filteredPosts.length,
      page: page,
      limit: limit,
      totalPages,
      currentPage: page,
      totalPosts: filteredPosts.length,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  };
};

// Mock single blog post for when backend is not available
const getMockBlogPostBySlug = (slug: string): SingleBlogResponse => {
  const mockPosts: BlogPost[] = [
    {
      id: '1',
      title: 'Getting Started with Modern Web Development',
      content: 'In this comprehensive guide, we\'ll explore the latest trends and technologies in web development. From React and Vue.js to serverless architectures and microservices, we\'ll cover everything you need to know to build modern, scalable applications.\n\n## What is Modern Web Development?\n\nModern web development has evolved significantly from the early days of static HTML pages. Today\'s applications are dynamic, interactive, and built with powerful frameworks and tools that make development faster and more efficient.\n\n## Key Technologies\n\n- **Frontend Frameworks**: React, Vue.js, Angular\n- **Backend Technologies**: Node.js, Python, Go\n- **Databases**: MongoDB, PostgreSQL, Redis\n- **Cloud Platforms**: AWS, Google Cloud, Azure\n\n## Getting Started\n\nTo begin your journey in modern web development, start by learning the fundamentals of HTML, CSS, and JavaScript. Then, choose a framework that aligns with your goals and start building projects.\n\n## Conclusion\n\nModern web development offers endless possibilities for creating innovative applications. With the right tools and knowledge, you can build anything from simple websites to complex enterprise applications.',
      excerpt: 'Learn about modern web development practices and tools that can help you build better applications.',
      author: 'Admin User',
      authorEmail: 'admin@example.com',
      publishedAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
      status: 'published',
      tags: ['web development', 'javascript', 'react', 'typescript'],
      category: 'Technology',
      readTime: 5,
      views: 1250,
      likes: 45,
      slug: 'getting-started-modern-web-development',
      featuredImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop'
    },
    {
      id: '2',
      title: 'The Future of Digital Marketing',
      content: 'Digital marketing is evolving rapidly with new technologies and platforms emerging every day. In this article, we\'ll explore the trends that are shaping the future of digital marketing and how businesses can adapt to stay ahead.\n\n## AI and Machine Learning\n\nArtificial intelligence is revolutionizing how we approach marketing. From personalized content recommendations to automated customer service, AI is making marketing more efficient and effective.\n\n## Voice Search Optimization\n\nWith the rise of smart speakers and voice assistants, optimizing for voice search is becoming increasingly important. This means focusing on natural language queries and conversational content.\n\n## Video Marketing\n\nVideo content continues to dominate social media and search results. Short-form videos, live streaming, and interactive content are becoming essential tools for digital marketers.\n\n## Privacy and Data Protection\n\nAs privacy regulations become stricter, marketers must find new ways to reach audiences while respecting their privacy. This includes first-party data collection and transparent communication.\n\n## Conclusion\n\nThe future of digital marketing is exciting and full of opportunities. By staying informed about new technologies and trends, businesses can create more effective marketing strategies.',
      excerpt: 'Discover the latest trends and strategies in digital marketing for 2024.',
      author: 'Admin User',
      authorEmail: 'admin@example.com',
      publishedAt: '2024-01-10T14:30:00Z',
      updatedAt: '2024-01-10T14:30:00Z',
      status: 'published',
      tags: ['marketing', 'digital', 'strategy', 'ai'],
      category: 'Business',
      readTime: 8,
      views: 890,
      likes: 32,
      slug: 'future-digital-marketing',
      featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop'
    }
  ];

  const post = mockPosts.find(p => p.slug === slug);
  
  if (!post) {
    return {
      success: false,
      data: {} as BlogPost,
      message: 'Blog post not found'
    };
  }

  return {
    success: true,
    data: post
  };
};

// Get a single blog post by slug (public)
export const getBlogPostBySlug = async (slug: string): Promise<SingleBlogResponse> => {
  try {
    // Try public endpoint first, fallback to admin endpoint, then mock data
    let response;
    try {
      response = await fetch(`${API_BASE_URL}/blog/public/${slug}`);
      
      if (!response.ok && response.status === 404) {
        console.log('Public endpoint not available, trying admin endpoint...');
        response = await fetch(`${API_BASE_URL}/blog/${slug}`);
      }
      
      if (!response.ok && response.status === 404) {
        console.log('Admin endpoint not available, using mock data...');
        return getMockBlogPostBySlug(slug);
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (fetchError) {
      console.log('Network error, using mock data...');
      return getMockBlogPostBySlug(slug);
    }
  } catch (error) {
    console.error('Error fetching blog post:', error);
    throw error;
  }
};

// Get blog posts by category (public)
export const getBlogPostsByCategory = async (
  category: string,
  page: number = 1,
  limit: number = 10
): Promise<BlogResponse> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString()
    });

    const response = await fetch(`${API_BASE_URL}/blog/public/category/${category}?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching blog posts by category:', error);
    throw error;
  }
};

// Get blog posts by tag (public)
export const getBlogPostsByTag = async (
  tag: string,
  page: number = 1,
  limit: number = 10
): Promise<BlogResponse> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString()
    });

    const response = await fetch(`${API_BASE_URL}/blog/public/tag/${tag}?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching blog posts by tag:', error);
    throw error;
  }
};

// Like a blog post (public)
export const likeBlogPost = async (postId: string): Promise<{ success: boolean; data: { likes: number } }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/public/${postId}/like`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error liking blog post:', error);
    throw error;
  }
};

// Get blog statistics (public)
export const getBlogStats = async (): Promise<BlogStatsResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/stats`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching blog stats:', error);
    throw error;
  }
};

// Admin functions (require authentication)
export const getAllBlogPosts = async (
  page: number = 1,
  limit: number = 10,
  status?: string,
  category?: string,
  search?: string
): Promise<BlogResponse> => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication required');
    }

    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString()
    });

    if (status && status !== 'all') {
      params.append('status', status);
    }

    if (category && category !== 'all') {
      params.append('category', category);
    }

    if (search) {
      params.append('search', search);
    }

    const response = await fetch(`${API_BASE_URL}/blog?${params}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching all blog posts:', error);
    throw error;
  }
};

export const createBlogPost = async (postData: Partial<BlogPost>): Promise<SingleBlogResponse> => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE_URL}/blog`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(postData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating blog post:', error);
    throw error;
  }
};

export const updateBlogPost = async (postId: string, postData: Partial<BlogPost>): Promise<SingleBlogResponse> => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE_URL}/blog/${postId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(postData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating blog post:', error);
    throw error;
  }
};

export const deleteBlogPost = async (postId: string): Promise<{ success: boolean; message: string }> => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE_URL}/blog/${postId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error deleting blog post:', error);
    throw error;
  }
};
