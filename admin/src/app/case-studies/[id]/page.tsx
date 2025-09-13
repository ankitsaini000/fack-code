"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface CaseStudy {
  _id: string;
  title: string;
  description: string;
  content: string;
  industry: string;
  clientName: string;
  projectDuration: string;
  budget: string;
  results: string;
  challenges: string;
  solutions: string;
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

export default function CaseStudyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params as { id: string };
  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (id) fetchCaseStudy();
  }, [id]);

  const fetchCaseStudy = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/case-studies/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error("Failed to fetch case study");
      const data = await res.json();
      setCaseStudy(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch case study");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus: 'draft' | 'published' | 'archived') => {
    if (!caseStudy) return;
    
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/case-studies/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (!res.ok) throw new Error('Failed to update case study status');
      
      setActionSuccess(`Case study ${newStatus} successfully.`);
      setCaseStudy(prev => prev ? { ...prev, status: newStatus } : prev);
    } catch (err: any) {
      setActionError(err.message || 'Failed to update case study status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleFeaturedToggle = async () => {
    if (!caseStudy) return;
    
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/case-studies/${id}/featured`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ featured: !caseStudy.featured })
      });
      
      if (!res.ok) throw new Error('Failed to update featured status');
      
      setActionSuccess(`Case study ${!caseStudy.featured ? 'featured' : 'unfeatured'} successfully.`);
      setCaseStudy(prev => prev ? { ...prev, featured: !prev.featured } : prev);
    } catch (err: any) {
      setActionError(err.message || 'Failed to update featured status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!caseStudy || !confirm('Are you sure you want to delete this case study? This action cannot be undone.')) return;
    
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/case-studies/${id}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      
      if (!res.ok) throw new Error('Failed to delete case study');
      
      setActionSuccess('Case study deleted successfully.');
      setTimeout(() => {
        router.push('/case-studies');
      }, 1500);
    } catch (err: any) {
      setActionError(err.message || 'Failed to delete case study');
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
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Case Study Details</h1>
          <p style={{ color: '#666', fontSize: 16 }}>View and manage case study information</p>
        </div>
        {caseStudy && (
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {getStatusBadge(caseStudy.status)}
            {caseStudy.featured && (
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
          <div style={{ fontSize: 18, color: '#666' }}>Loading case study details...</div>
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
      ) : !caseStudy ? (
        <div style={{ 
          background: '#fff', 
          borderRadius: 16, 
          boxShadow: '0 2px 12px #2563eb11', 
          padding: 40,
          textAlign: 'center'
        }}>
          <div style={{ color: '#888', fontSize: 18 }}>Case study not found.</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 24 }}>
          {/* Case Study Header */}
          <div style={{ 
            background: '#fff', 
            borderRadius: 16, 
            boxShadow: '0 2px 12px #2563eb11', 
            padding: 32 
          }}>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 16, color: '#111' }}>
                {caseStudy.title}
              </h2>
              <p style={{ color: '#666', fontSize: 18, lineHeight: 1.6, marginBottom: 24 }}>
                {caseStudy.description}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Client</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{caseStudy.clientName}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Industry</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{caseStudy.industry || 'Not specified'}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Duration</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{caseStudy.projectDuration || 'Not specified'}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Budget</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{caseStudy.budget || 'Not specified'}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Created By</h3>
                <p style={{ color: '#666', fontSize: 16 }}>{caseStudy.createdBy.fullName}</p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Created</h3>
                <p style={{ color: '#666', fontSize: 16 }}>
                  {new Date(caseStudy.createdAt).toLocaleDateString()} at {new Date(caseStudy.createdAt).toLocaleTimeString()}
                </p>
              </div>
            </div>

            {caseStudy.tags.length > 0 && (
              <div style={{ marginTop: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Tags</h3>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {caseStudy.tags.map(tag => (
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
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, color: '#111' }}>Case Study Content</h3>
            
            <div style={{ marginBottom: 24 }}>
              <h4 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Overview</h4>
              <div style={{ 
                background: '#f9fafb', 
                padding: 20, 
                borderRadius: 8, 
                color: '#666', 
                fontSize: 16, 
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap'
              }}>
                {caseStudy.content}
              </div>
            </div>

            {caseStudy.challenges && (
              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Challenges</h4>
                <div style={{ 
                  background: '#fef2f2', 
                  padding: 20, 
                  borderRadius: 8, 
                  color: '#666', 
                  fontSize: 16, 
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap'
                }}>
                  {caseStudy.challenges}
                </div>
              </div>
            )}

            {caseStudy.solutions && (
              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Solutions</h4>
                <div style={{ 
                  background: '#f0f9ff', 
                  padding: 20, 
                  borderRadius: 8, 
                  color: '#666', 
                  fontSize: 16, 
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap'
                }}>
                  {caseStudy.solutions}
                </div>
              </div>
            )}

            {caseStudy.results && (
              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Results</h4>
                <div style={{ 
                  background: '#f0fdf4', 
                  padding: 20, 
                  borderRadius: 8, 
                  color: '#666', 
                  fontSize: 16, 
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap'
                }}>
                  {caseStudy.results}
                </div>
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
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, color: '#111' }}>Case Study Actions</h3>
            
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
              {caseStudy.status !== 'published' && (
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

              {caseStudy.status !== 'draft' && (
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

              {caseStudy.status !== 'archived' && (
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
                  background: caseStudy.featured ? '#dc2626' : '#fbbf24',
                  color: caseStudy.featured ? '#fff' : '#92400e',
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
                <span>{caseStudy.featured ? '⭐' : '☆'}</span>
                {caseStudy.featured ? 'Unfeature' : 'Feature'}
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
                Delete Case Study
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
