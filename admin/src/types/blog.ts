export interface BlogPost {
  id: string;
  _id?: string; // MongoDB uses _id, but we'll also support id for compatibility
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

export interface BlogCategory {
  id: string;
  name: string;
  description: string;
  color: string;
  postCount: number;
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
