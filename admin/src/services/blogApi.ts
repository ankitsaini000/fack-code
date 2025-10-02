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

export interface CreateBlogPost {
  title: string;
  content: string;
  excerpt: string;
  author: string;
  authorEmail: string;
  status: 'draft' | 'published';
  tags: string[];
  category: string;
  featuredImage?: string;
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
  };
}

export interface SingleBlogResponse {
  success: boolean;
  data: BlogPost;
}

export interface BlogStatsResponse {
  success: boolean;
  data: BlogStats;
}

// Get all blog posts (admin)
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

// Get a single blog post by ID (admin)
export const getBlogPostById = async (postId: string): Promise<SingleBlogResponse> => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE_URL}/blog/${postId}`, {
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
    console.error('Error fetching blog post:', error);
    throw error;
  }
};

// Create a new blog post (admin)
export const createBlogPost = async (postData: CreateBlogPost): Promise<SingleBlogResponse> => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication required');
    }

    console.log('Sending blog post data:', postData);

    const response = await fetch(`${API_BASE_URL}/blog`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(postData),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating blog post:', error);
    throw error;
  }
};

// Update a blog post (admin)
export const updateBlogPost = async (postId: string, postData: Partial<CreateBlogPost>): Promise<SingleBlogResponse> => {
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
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating blog post:', error);
    throw error;
  }
};

// Delete a blog post (admin)
export const deleteBlogPost = async (postId: string): Promise<{ success: boolean; message: string }> => {
  try {
    // Validate postId
    if (!postId || postId.trim() === '') {
      throw new Error('Post ID is required');
    }

    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication required');
    }

    console.log('Attempting to delete blog post with ID:', postId);

    const response = await fetch(`${API_BASE_URL}/blog/${postId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    console.log('Delete response status:', response.status);
    
    if (!response.ok) {
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch (parseError) {
        console.error('Error parsing error response:', parseError);
      }
      throw new Error(errorMessage);
    }

    const result = await response.json();
    console.log('Delete successful:', result);
    return result;
  } catch (error) {
    console.error('Error deleting blog post:', error);
    // Return a structured error response instead of throwing
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to delete blog post'
    };
  }
};

// Get blog statistics (admin)
export const getBlogStats = async (): Promise<BlogStatsResponse> => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE_URL}/blog/stats`, {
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
    console.error('Error fetching blog stats:', error);
    throw error;
  }
};
