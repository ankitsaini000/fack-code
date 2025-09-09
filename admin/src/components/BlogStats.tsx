"use client";

import React from 'react';
import { type BlogStats } from '../types/blog';

interface BlogStatsProps {
  stats: BlogStats;
}

const BlogStats: React.FC<BlogStatsProps> = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Posts',
      value: stats.totalPosts,
      icon: '📝',
      color: '#2563eb',
      bgColor: '#dbeafe'
    },
    {
      title: 'Published',
      value: stats.publishedPosts,
      icon: '✅',
      color: '#10b981',
      bgColor: '#d1fae5'
    },
    {
      title: 'Drafts',
      value: stats.draftPosts,
      icon: '📄',
      color: '#f59e0b',
      bgColor: '#fef3c7'
    },
    {
      title: 'Total Views',
      value: stats.totalViews,
      icon: '👁️',
      color: '#8b5cf6',
      bgColor: '#ede9fe'
    },
    {
      title: 'Total Likes',
      value: stats.totalLikes,
      icon: '❤️',
      color: '#ef4444',
      bgColor: '#fee2e2'
    }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '32px'
    }}>
      {statCards.map((stat, index) => (
        <div
          key={`stat-${stat.title}-${index}`}
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
            border: '1px solid #e5e7eb',
            transition: 'transform 0.2s, box-shadow 0.2s',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.12)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.06)';
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px'
          }}>
            <div style={{
              background: stat.bgColor,
              borderRadius: '12px',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '24px' }}>{stat.icon}</span>
            </div>
            <div style={{
              fontSize: '32px',
              fontWeight: '800',
              color: stat.color,
              textShadow: `0 2px 8px ${stat.color}22`
            }}>
              {stat.value}
            </div>
          </div>
          <h3 style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#374151',
            margin: 0
          }}>
            {stat.title}
          </h3>
        </div>
      ))}

      {/* Popular Tags */}
      <div style={{
        background: '#ffffff',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
        border: '1px solid #e5e7eb',
        gridColumn: 'span 2'
      }}>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '700',
          color: '#111827',
          margin: '0 0 16px 0',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          🏷️ Popular Tags
        </h3>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          {stats.popularTags.slice(0, 10).map((tag, index) => (
            <span
              key={`tag-${tag.tag}-${index}`}
              style={{
                background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                color: '#ffffff',
                padding: '6px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              {tag.tag}
              <span style={{
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '10px',
                padding: '2px 6px',
                fontSize: '10px'
              }}>
                {tag.count}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Recent Posts */}
      <div style={{
        background: '#ffffff',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
        border: '1px solid #e5e7eb',
        gridColumn: 'span 2'
      }}>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '700',
          color: '#111827',
          margin: '0 0 16px 0',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          📰 Recent Posts
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {stats.recentPosts.slice(0, 5).map((post, index) => (
            <div
              key={`recent-post-${post.id || post.title || index}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: '#f8fafc',
                borderRadius: '8px',
                transition: 'background 0.2s',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#f1f5f9';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = '#f8fafc';
              }}
            >
              {post.featuredImage ? (
                <img
                  src={post.featuredImage}
                  alt={post.title}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  {post.title.charAt(0).toUpperCase()}
                </div>
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4 style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#111827',
                  margin: '0 0 4px 0',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {post.title}
                </h4>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  color: '#6b7280'
                }}>
                  <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                  <span>•</span>
                  <span style={{
                    background: post.status === 'published' ? '#d1fae5' : '#fef3c7',
                    color: post.status === 'published' ? '#10b981' : '#f59e0b',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: '600',
                    textTransform: 'capitalize'
                  }}>
                    {post.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogStats;
