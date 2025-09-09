import { Request, Response } from 'express';
import BlogPost, { IBlogPost } from '../models/BlogPost';

// Get published blog posts for public viewing
export const getPublishedBlogPosts = async (req: Request, res: Response) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      search,
      sortBy = 'publishedAt',
      sortOrder = 'DESC'
    } = req.query;

    const skip = (Number(page) - 1) * Number(limit);
    const filter: any = {
      status: 'published' // Only published posts for public
    };

    // Add filters
    if (category && category !== 'all') {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search as string, 'i')] } }
      ];
    }

    const sort: any = {};
    sort[sortBy as string] = sortOrder === 'DESC' ? -1 : 1;

    const [posts, total] = await Promise.all([
      BlogPost.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      BlogPost.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(total / Number(limit));

    res.json({
      success: true,
      data: posts,
      pagination: {
        currentPage: Number(page),
        totalPages,
        totalPosts: total,
        hasNextPage: Number(page) < totalPages,
        hasPrevPage: Number(page) > 1
      }
    });
  } catch (error) {
    console.error('Error fetching published blog posts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog posts',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Get all blog posts with optional filtering (admin)
export const getAllBlogPosts = async (req: Request, res: Response) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      category,
      search,
      sortBy = 'publishedAt',
      sortOrder = 'DESC'
    } = req.query;

    const skip = (Number(page) - 1) * Number(limit);
    const filter: any = {};

    // Add filters
    if (status && status !== 'all') {
      filter.status = status;
    }

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search as string, 'i')] } }
      ];
    }

    const sort: any = {};
    sort[sortBy as string] = sortOrder === 'DESC' ? -1 : 1;

    const [posts, total] = await Promise.all([
      BlogPost.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      BlogPost.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: posts,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog posts',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Get a single published blog post by ID or slug (public)
export const getPublishedBlogPost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // Import mongoose to check if id is a valid ObjectId
    const mongoose = require('mongoose');
    
    // Build query conditions
    const queryConditions: any[] = [{ slug: id }];
    
    // Only add _id condition if id is a valid ObjectId
    if (mongoose.Types.ObjectId.isValid(id)) {
      queryConditions.push({ _id: id });
    }
    
    // Try to find by slug first, then by ID (if valid ObjectId)
    let post = await BlogPost.findOne({ 
      $or: queryConditions,
      status: 'published' // Only published posts for public
    }).lean();

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    // Increment view count
    await BlogPost.findByIdAndUpdate(post._id, { $inc: { views: 1 } });

    res.json({
      success: true,
      data: post
    });
  } catch (error) {
    console.error('Error fetching blog post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog post',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Get a single blog post by ID or slug (admin)
export const getBlogPost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // Import mongoose to check if id is a valid ObjectId
    const mongoose = require('mongoose');
    
    // Build query conditions
    const queryConditions: any[] = [{ slug: id }];
    
    // Only add _id condition if id is a valid ObjectId
    if (mongoose.Types.ObjectId.isValid(id)) {
      queryConditions.push({ _id: id });
    }
    
    const post = await BlogPost.findOne({ 
      $or: queryConditions
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    // Increment view count if post is published
    if (post.status === 'published') {
      await BlogPost.findByIdAndUpdate(post._id, { $inc: { views: 1 } });
    }

    res.json({
      success: true,
      data: post
    });
  } catch (error) {
    console.error('Error fetching blog post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog post',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Create a new blog post
export const createBlogPost = async (req: Request, res: Response) => {
  try {
    const {
      title,
      content,
      excerpt,
      author,
      authorEmail,
      status = 'draft',
      tags = [],
      category,
      featuredImage
    } = req.body;

    // Validate required fields
    if (!title || !content || !excerpt || !author || !authorEmail || !category) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: title, content, excerpt, author, authorEmail, category'
      });
    }

    // Generate slug from title
    let slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();

    // Ensure slug is unique
    let counter = 1;
    let originalSlug = slug;
    while (await BlogPost.findOne({ slug })) {
      slug = `${originalSlug}-${counter}`;
      counter++;
    }

    const blogPost = new BlogPost({
      title,
      content,
      excerpt,
      author,
      authorEmail,
      status,
      tags,
      category,
      featuredImage,
      slug,
      publishedAt: status === 'published' ? new Date() : new Date()
    });

    console.log('Creating blog post with data:', {
      title,
      slug,
      status,
      category,
      author,
      tags: tags.length
    });

    await blogPost.save();

    res.status(201).json({
      success: true,
      message: 'Blog post created successfully',
      data: blogPost
    });
  } catch (error) {
    console.error('Error creating blog post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create blog post',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Update a blog post
export const updateBlogPost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const post = await BlogPost.findById(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    // If status is being changed to published, update publishedAt
    if (updateData.status === 'published' && post.status !== 'published') {
      updateData.publishedAt = new Date();
    }

    const updatedPost = await BlogPost.findByIdAndUpdate(
      id,
      { ...updateData, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Blog post updated successfully',
      data: updatedPost
    });
  } catch (error) {
    console.error('Error updating blog post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update blog post',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Delete a blog post
export const deleteBlogPost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const post = await BlogPost.findById(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    await BlogPost.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Blog post deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting blog post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete blog post',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Get blog statistics
export const getBlogStats = async (req: Request, res: Response) => {
  try {
    const [totalPosts, publishedPosts, draftPosts, totalViewsResult, totalLikesResult] = await Promise.all([
      BlogPost.countDocuments(),
      BlogPost.countDocuments({ status: 'published' }),
      BlogPost.countDocuments({ status: 'draft' }),
      BlogPost.aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }]),
      BlogPost.aggregate([{ $group: { _id: null, total: { $sum: '$likes' } } }])
    ]);
    
    const totalViews = totalViewsResult[0]?.total || 0;
    const totalLikes = totalLikesResult[0]?.total || 0;

    // Get popular tags
    const tagAggregation = await BlogPost.aggregate([
      { $match: { status: 'published' } },
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { tag: '$_id', count: 1, _id: 0 } }
    ]);

    // Get recent posts
    const recentPosts = await BlogPost.find(
      { status: 'published' },
      { title: 1, slug: 1, publishedAt: 1, status: 1, views: 1, likes: 1, featuredImage: 1 }
    )
      .sort({ publishedAt: -1 })
      .limit(5)
      .lean();

    res.json({
      success: true,
      data: {
        totalPosts,
        publishedPosts,
        draftPosts,
        totalViews,
        totalLikes,
        popularTags: tagAggregation,
        recentPosts
      }
    });
  } catch (error) {
    console.error('Error fetching blog stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog statistics',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Like a blog post
export const likeBlogPost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const post = await BlogPost.findById(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }

    const updatedPost = await BlogPost.findByIdAndUpdate(
      id,
      { $inc: { likes: 1 } },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Blog post liked successfully',
      data: { likes: updatedPost?.likes || post.likes + 1 }
    });
  } catch (error) {
    console.error('Error liking blog post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to like blog post',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Get blog posts by category
export const getBlogPostsByCategory = async (req: Request, res: Response) => {
  try {
    const { category } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const [posts, total] = await Promise.all([
      BlogPost.find({ 
        category,
        status: 'published'
      })
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      BlogPost.countDocuments({ 
        category,
        status: 'published'
      })
    ]);

    res.json({
      success: true,
      data: posts,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching blog posts by category:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog posts by category',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Get blog posts by tag
export const getBlogPostsByTag = async (req: Request, res: Response) => {
  try {
    const { tag } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const [posts, total] = await Promise.all([
      BlogPost.find({ 
        tags: { $in: [tag] },
        status: 'published'
      })
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      BlogPost.countDocuments({ 
        tags: { $in: [tag] },
        status: 'published'
      })
    ]);

    res.json({
      success: true,
      data: posts,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching blog posts by tag:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog posts by tag',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};
