"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface SuccessStory {
  _id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  clientName: string;
  clientRole: string;
  company: string;
  industry: string;
  projectType: string;
  duration: string;
  results: string;
  metrics: string;
  testimonial: string;
  images: string[];
  featuredImage: string;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  createdBy: {
    _id: string;
    fullName: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export default function SuccessStoryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params as { id: string };
  const [successStory, setSuccessStory] = useState<SuccessStory | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (id) fetchSuccessStory();
  }, [id]);

  const fetchSuccessStory = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/success-stories/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error("Failed to fetch success story");
      const data = await res.json();
      setSuccessStory(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch success story");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus: 'draft' | 'published' | 'archived') => {
    if (!successStory) return;
    
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/success-stories/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (!res.ok) throw new Error('Failed to update success story status');
      
      setActionSuccess(`Success story ${newStatus} successfully.`);
      setSuccessStory(prev => prev ? { ...prev, status: newStatus } : prev);
    } catch (err: any) {
      setActionError(err.message || 'Failed to update success story status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleFeaturedToggle = async () => {
    if (!successStory) return;
    
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/success-stories/${id}/featured`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ featured: !successStory.featured })
      });
      
      if (!res.ok) throw new Error('Failed to update featured status');
      
      setActionSuccess(`Success story ${!successStory.featured ? 'featured' : 'unfeatured'} successfully.`);
      setSuccessStory(prev => prev ? { ...prev, featured: !prev.featured } : prev);
    } catch (err: any) {
      setActionError(err.message || 'Failed to update featured status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!successStory || !confirm('Are you sure you want to delete this success story? This action cannot be undone.')) return;
    
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/success-stories/${id}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      
      if (!res.ok) throw new Error('Failed to delete success story');
      
      setActionSuccess('Success story deleted successfully.');
      setTimeout(() => {
        router.push('/success-stories');
      }, 1500);
    } catch (err: any) {
      setActionError(err.message || 'Failed to delete success story');
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      published: { color: 'bg-green-100 text-green-800 border-green-200', label: 'Published', icon: '✅' },
      draft: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', label: 'Draft', icon: '📝' },
      archived: { color: 'bg-gray-100 text-gray-800 border-gray-200', label: 'Archived', icon: '📦' }
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${config.color}`}>
        <span className="mr-1">{config.icon}</span>
        {config.label}
      </span>
    );
  };

  return (
    <div style={{ padding: 32 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <button
          onClick={() => router.back()}
          style={{
            background: 'none',
            border: '1px solid #e5e7eb',
            borderRadius: 8,
            padding: '8px 12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 14,
            fontWeight: 600,
            color: '#374151'
          }}
        >
          ← Back
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Success Story Details</h1>
          <p style={{ color: '#666', fontSize: 16 }}>View and manage success story information</p>
        </div>
        {successStory && (
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {getStatusBadge(successStory.status)}
            {successStory.featured && (
              <span style={{
                padding: '8px 12px',
                background: '#fbbf24',
                color: '#92400e',
                borderRadius: 20,
                fontSize: 14,
                fontWeight: 600
              }}>
                ⭐ Featured
              </span>
            )}
          </div>
        )}
      </div>

      {loading ? (
        <div style={{ 
          background: '#fff', 
          borderRadius: 16, 
          boxShadow: '0 2px 12px #2563eb11', 
          padding: 40,
          textAlign: 'center'
        }}>
          <div style={{ fontSize: 18, color: '#666' }}>Loading success story details...</div>
        </div>
      ) : error ? (
        <div style={{ 
          background: '#fff', 
          borderRadius: 16, 
          boxShadow: '0 2px 12px #2563eb11', 
          padding: 40,
          textAlign: 'center'
        }}>
          <div style={{ color: 'red', fontSize: 18 }}>{error}</div>
        </div>
      ) : !successStory ? (
        <div style={{ 
          background: '#fff', 
          borderRadius: 16, 
          boxShadow: '0 2px 12px #2563eb11', 
          padding: 40,
          textAlign: 'center'
        }}>
          <div style={{ color: '#888', fontSize: 18 }}>Success story not found.</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 24 }}>
          {/* Success Story Header */}
          <div style={{ 
            background: '#fff', 
            borderRadius: 16, 
            boxShadow: '0 2px 12px #2563eb11', 
            padding: 32 
          }}>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 16, color: '#111' }}>
                {successStory.title}
              </h2>
              <p style={{ color: '#666', fontSize: 18, lineHeight: 1.6, marginBottom: 24 }}>
                {successStory.description}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Client</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{successStory.clientName}</p>
                {successStory.clientRole && (
                  <p style={{ color: '#888', fontSize: 14 }}>{successStory.clientRole}</p>
                )}
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Company</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{successStory.company}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Category</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{successStory.category}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Industry</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{successStory.industry || 'Not specified'}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Project Type</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{successStory.projectType || 'Not specified'}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Duration</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{successStory.duration || 'Not specified'}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Created By</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{successStory.createdBy.fullName}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Created</h3>
                <p style={{ color: '#666', fontSize: 16 }}>
                  {new Date(successStory.createdAt).toLocaleDateString()} at {new Date(successStory.createdAt).toLocaleTimeString()}
                </p>
              </div>
            </div>

            {successStory.tags.length > 0 && (
              <div style={{ marginTop: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Tags</h3>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {successStory.tags.map(tag => (
                    <span
                      key={tag}
                      style={{
                        padding: '6px 12px',
                        background: '#e0e7ff',
                        borderRadius: 20,
                        fontSize: 14,
                        fontWeight: 600,
                        color: '#3730a3'
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Content Sections */}
          <div style={{ 
            background: '#fff', 
            borderRadius: 16, 
            boxShadow: '0 2px 12px #2563eb11', 
            padding: 32 
          }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, color: '#111' }}>Success Story Content</h3>
            
            <div style={{ marginBottom: 24 }}>
              <h4 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Story Overview</h4>
              <div style={{ 
                background: '#f9fafb', 
                padding: 20, 
                borderRadius: 8, 
                color: '#666', 
                fontSize: 16, 
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap'
              }}>
                {successStory.content}
              </div>
            </div>

            {successStory.results && (
              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Results Achieved</h4>
                <div style={{ 
                  background: '#f0fdf4', 
                  padding: 20, 
                  borderRadius: 8, 
                  color: '#666', 
                  fontSize: 16, 
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap'
                }}>
                  {successStory.results}
                </div>
              </div>
            )}

            {successStory.metrics && (
              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Key Metrics</h4>
                <div style={{ 
                  background: '#fef3c7', 
                  padding: 20, 
                  borderRadius: 8, 
                  color: '#666', 
                  fontSize: 16, 
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap'
                }}>
                  {successStory.metrics}
                </div>
              </div>
            )}

            {successStory.testimonial && (
              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Client Testimonial</h4>
                <div style={{ 
                  background: '#f0f9ff', 
                  padding: 20, 
                  borderRadius: 8, 
                  borderLeft: '4px solid #2563eb',
                  color: '#1e40af', 
                  fontSize: 16, 
                  lineHeight: 1.6,
                  fontStyle: 'italic'
                }}>
                  "{successStory.testimonial}"
                </div>
                <p style={{ color: '#666', fontSize: 14, marginTop: 12, textAlign: 'right' }}>
                  - {successStory.clientName}{successStory.clientRole ? `, ${successStory.clientRole}` : ''} at {successStory.company}
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{ 
            background: '#fff', 
            borderRadius: 16, 
            boxShadow: '0 2px 12px #2563eb11', 
            padding: 32 
          }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, color: '#111' }}>Success Story Actions</h3>
            
            {/* Status Messages */}
            {actionError && (
              <div style={{ 
                background: '#fee2e2', 
                color: '#dc2626', 
                padding: 16, 
                borderRadius: 8, 
                marginBottom: 16,
                fontSize: 14
              }}>
                {actionError}
              </div>
            )}

            {actionSuccess && (
              <div style={{ 
                background: '#dcfce7', 
                color: '#166534', 
                padding: 16, 
                borderRadius: 8, 
                marginBottom: 16,
                fontSize: 14
              }}>
                {actionSuccess}
              </div>
            )}

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {/* Status Update Buttons */}
              {successStory.status !== 'published' && (
                <button
                  onClick={() => handleStatusUpdate('published')}
                  disabled={actionLoading}
                  style={{
                    background: '#16a34a',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    padding: '12px 24px',
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: actionLoading ? 'not-allowed' : 'pointer',
                    opacity: actionLoading ? 0.7 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8
                  }}
                >
                  <span>🚀</span>
                  Publish
                </button>
              )}

              {successStory.status !== 'draft' && (
                <button
                  onClick={() => handleStatusUpdate('draft')}
                  disabled={actionLoading}
                  style={{
                    background: '#f59e0b',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    padding: '12px 24px',
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: actionLoading ? 'not-allowed' : 'pointer',
                    opacity: actionLoading ? 0.7 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8
                  }}
                >
                  <span>📝</span>
                  Move to Draft
                </button>
              )}

              {successStory.status !== 'archived' && (
                <button
                  onClick={() => handleStatusUpdate('archived')}
                  disabled={actionLoading}
                  style={{
                    background: '#6b7280',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    padding: '12px 24px',
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: actionLoading ? 'not-allowed' : 'pointer',
                    opacity: actionLoading ? 0.7 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8
                  }}
                >
                  <span>📦</span>
                  Archive
                </button>
              )}

              {/* Featured Toggle */}
              <button
                onClick={handleFeaturedToggle}
                disabled={actionLoading}
                style={{
                  background: successStory.featured ? '#dc2626' : '#fbbf24',
                  color: successStory.featured ? '#fff' : '#92400e',
                  border: 'none',
                  borderRadius: 8,
                  padding: '12px 24px',
                  fontWeight: 600,
                  fontSize: 16,
                  cursor: actionLoading ? 'not-allowed' : 'pointer',
                  opacity: actionLoading ? 0.7 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <span>{successStory.featured ? '⭐' : '☆'}</span>
                {successStory.featured ? 'Unfeature' : 'Feature'}
              </button>

              {/* Delete Button */}
              <button
                onClick={handleDelete}
                disabled={actionLoading}
                style={{
                  background: '#dc2626',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 8,
                  padding: '12px 24px',
                  fontWeight: 600,
                  fontSize: 16,
                  cursor: actionLoading ? 'not-allowed' : 'pointer',
                  opacity: actionLoading ? 0.7 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <span>🗑️</span>
                Delete Success Story
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
