"use client";

import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import DashboardHeader from '../../components/DashboardHeader';
import BlogStats from '../../components/BlogStats';
import BlogList from '../../components/BlogList';
import BlogEditor from '../../components/BlogEditor';
import { BlogPost, CreateBlogPost, BlogStats as BlogStatsType } from '../../types/blog';
import { getAllBlogPosts, createBlogPost, updateBlogPost, deleteBlogPost, getBlogStats } from '../../services/blogApi';

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [stats, setStats] = useState<BlogStatsType>({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    totalViews: 0,
    totalLikes: 0,
    popularTags: [],
    recentPosts: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBlogData();
  }, []);

  const loadBlogData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Load posts and stats in parallel
      const [postsResponse, statsResponse] = await Promise.all([
        getAllBlogPosts(1, 100), // Get all posts for admin view
        getBlogStats()
      ]);

      if (postsResponse.success) {
        console.log('Raw blog posts data:', postsResponse.data);
        // Map _id to id for compatibility
        const mappedPosts = postsResponse.data.map((post: any, index: number) => {
          console.log('Processing post:', { id: post.id, _id: post._id, title: post.title });
          const postId = post.id || post._id || `temp-${index}-${Date.now()}`;
          return {
            ...post,
            id: postId
          };
        });
        console.log('Mapped posts:', mappedPosts);
        setPosts(mappedPosts);
      }

      if (statsResponse.success) {
        setStats(statsResponse.data);
      }
    } catch (error) {
      console.error('Error loading blog data:', error);
      setError(error instanceof Error ? error.message : 'Failed to load blog data');
    } finally {
      setIsLoading(false);
    }
  };



  const handleCreatePost = () => {
    setEditingPost(null);
    setShowEditor(true);
  };

  const handleEditPost = (post: BlogPost) => {
    setEditingPost(post);
    setShowEditor(true);
  };

  const handleSavePost = async (postData: CreateBlogPost) => {
    setIsSaving(true);
    setError(null);
    
    try {
      let response;
      
      if (editingPost) {
        // Update existing post
        response = await updateBlogPost(editingPost.id, postData);
      } else {
        // Create new post
        response = await createBlogPost(postData);
      }
      
      if (response.success) {
        // Reload data to get updated posts and stats
        await loadBlogData();
        setShowEditor(false);
        setEditingPost(null);
      }
    } catch (error) {
      console.error('Error saving post:', error);
      setError(error instanceof Error ? error.message : 'Failed to save blog post');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (!postId) {
      setError('Invalid post ID');
      return;
    }

    if (window.confirm('Are you sure you want to delete this blog post?')) {
      try {
        setError(null);
        console.log('Deleting blog post with ID:', postId);
        
        const response = await deleteBlogPost(postId);
        
        if (response.success) {
          console.log('Blog post deleted successfully');
          // Reload data to get updated posts and stats
          await loadBlogData();
        } else {
          console.error('Delete failed:', response.message);
          setError(response.message || 'Failed to delete blog post');
        }
      } catch (error) {
        console.error('Error deleting post:', error);
        setError(error instanceof Error ? error.message : 'Failed to delete blog post');
      }
    }
  };

  const handleViewPost = (post: BlogPost) => {
    // In a real app, this would navigate to the blog post view
    window.open(`/blog/${post.slug}`, '_blank');
  };

  const handleCancelEdit = () => {
    setShowEditor(false);
    setEditingPost(null);
  };

  if (showEditor) {
    return (
      <DashboardLayout>
        <div style={{ padding: '24px' }}>
          <BlogEditor
            initialData={editingPost || undefined}
            onSave={handleSavePost}
            onCancel={handleCancelEdit}
            isLoading={isSaving}
          />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div style={{ padding: '24px' }}>
        <DashboardHeader />
        
        {/* Error Display */}
        {error && (
          <div style={{
            background: '#fee2e2',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '24px',
            color: '#dc2626',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            {error}
          </div>
        )}
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '32px'
        }}>
          <div>
            <h1 style={{
              fontSize: '32px',
              fontWeight: '800',
              color: '#111827',
              margin: '0 0 8px 0',
              background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Blog Management
            </h1>
            <p style={{
              fontSize: '16px',
              color: '#6b7280',
              margin: 0
            }}>
              Create, edit, and manage your blog posts
            </p>
          </div>
          <button
            onClick={handleCreatePost}
            style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '12px',
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(37, 99, 235, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
            }}
          >
            <span style={{ fontSize: '18px' }}>✏️</span>
            Create New Post
          </button>
        </div>

        <BlogStats stats={stats} />
        
        <BlogList
          posts={posts}
          onEdit={handleEditPost}
          onDelete={handleDeletePost}
          onView={handleViewPost}
          isLoading={isLoading}
        />
      </div>
    </DashboardLayout>
  );
}
