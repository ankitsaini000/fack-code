"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface Resource {
  _id: string;
  title: string;
  description: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  category: string;
  tags: string[];
  uploadedBy: {
    _id: string;
    fullName: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

export default function ResourceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params as { id: string };
  const [resource, setResource] = useState<Resource | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (id) fetchResource();
  }, [id]);

  const fetchResource = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/resources/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error("Failed to fetch resource");
      const data = await res.json();
      setResource(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch resource");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async () => {
    if (!resource) return;
    
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/resources/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ isActive: !resource.isActive })
      });
      
      if (!res.ok) throw new Error('Failed to update resource status');
      
      setActionSuccess(`Resource ${!resource.isActive ? 'activated' : 'deactivated'} successfully.`);
      setResource(prev => prev ? { ...prev, isActive: !prev.isActive } : prev);
    } catch (err: any) {
      setActionError(err.message || 'Failed to update resource status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!resource || !confirm('Are you sure you want to delete this resource? This action cannot be undone.')) return;
    
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch(`http://localhost:5001/api/admin/resources/${id}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      
      if (!res.ok) throw new Error('Failed to delete resource');
      
      setActionSuccess('Resource deleted successfully.');
      setTimeout(() => {
        router.push('/resources');
      }, 1500);
    } catch (err: any) {
      setActionError(err.message || 'Failed to delete resource');
    } finally {
      setActionLoading(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.includes('pdf')) return '📄';
    if (fileType.includes('image')) return '🖼️';
    if (fileType.includes('video')) return '🎥';
    if (fileType.includes('audio')) return '🎵';
    if (fileType.includes('text') || fileType.includes('document')) return '📝';
    if (fileType.includes('spreadsheet') || fileType.includes('excel')) return '📊';
    if (fileType.includes('presentation') || fileType.includes('powerpoint')) return '📽️';
    return '📁';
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
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Resource Details</h1>
          <p style={{ color: '#666', fontSize: 16 }}>View and manage resource information</p>
        </div>
      </div>

      {loading ? (
        <div style={{ 
          background: '#fff', 
          borderRadius: 16, 
          boxShadow: '0 2px 12px #2563eb11', 
          padding: 40,
          textAlign: 'center'
        }}>
          <div style={{ fontSize: 18, color: '#666' }}>Loading resource details...</div>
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
      ) : !resource ? (
        <div style={{ 
          background: '#fff', 
          borderRadius: 16, 
          boxShadow: '0 2px 12px #2563eb11', 
          padding: 40,
          textAlign: 'center'
        }}>
          <div style={{ color: '#888', fontSize: 18 }}>Resource not found.</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 24 }}>
          {/* Resource Information Card */}
          <div style={{ 
            background: '#fff', 
            borderRadius: 16, 
            boxShadow: '0 2px 12px #2563eb11', 
            padding: 32 
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ fontSize: 48 }}>{getFileIcon(resource.fileType)}</div>
                <div>
                  <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8, color: '#111' }}>
                    {resource.title}
                  </h2>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center', fontSize: 14, color: '#666' }}>
                    <span>{resource.fileName}</span>
                    <span>•</span>
                    <span>{formatFileSize(resource.fileSize)}</span>
                    <span>•</span>
                    <span>{resource.fileType}</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span style={{
                  padding: '8px 16px',
                  borderRadius: 20,
                  fontSize: 14,
                  fontWeight: 600,
                  background: resource.isActive ? '#dcfce7' : '#fee2e2',
                  color: resource.isActive ? '#166534' : '#dc2626'
                }}>
                  {resource.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>

            {resource.description && (
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Description</h3>
                <p style={{ color: '#666', fontSize: 16, lineHeight: 1.6 }}>
                  {resource.description}
                </p>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Category</h3>
                <p style={{ color: '#666', fontSize: 16 }}>
                  {resource.category || 'No category specified'}
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Uploaded By</h3>
                <p style={{ color: '#666', fontSize: 16 }}>
                  {resource.uploadedBy.fullName} ({resource.uploadedBy.email})
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Created</h3>
                <p style={{ color: '#666', fontSize: 16 }}>
                  {new Date(resource.createdAt).toLocaleDateString()} at {new Date(resource.createdAt).toLocaleTimeString()}
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Last Updated</h3>
                <p style={{ color: '#666', fontSize: 16 }}>
                  {new Date(resource.updatedAt).toLocaleDateString()} at {new Date(resource.updatedAt).toLocaleTimeString()}
                </p>
              </div>
            </div>

            {resource.tags.length > 0 && (
              <div style={{ marginTop: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Tags</h3>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {resource.tags.map(tag => (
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

          {/* File Actions Card */}
          <div style={{ 
            background: '#fff', 
            borderRadius: 16, 
            boxShadow: '0 2px 12px #2563eb11', 
            padding: 32 
          }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, color: '#111' }}>File Actions</h3>
            
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              padding: 20, 
              background: '#f9fafb', 
              borderRadius: 12, 
              marginBottom: 24 
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontSize: 24 }}>{getFileIcon(resource.fileType)}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 16, color: '#111' }}>{resource.fileName}</div>
                  <div style={{ fontSize: 14, color: '#666' }}>{formatFileSize(resource.fileSize)}</div>
                </div>
              </div>
              <a
                href={resource.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: 'linear-gradient(90deg, #2563eb 60%, #60a5fa 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 8,
                  padding: '12px 24px',
                  fontWeight: 600,
                  fontSize: 16,
                  cursor: 'pointer',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <span>📥</span> Download File
              </a>
            </div>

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
              <button
                onClick={handleStatusToggle}
                disabled={actionLoading}
                style={{
                  background: resource.isActive ? '#dc2626' : '#16a34a',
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
                {actionLoading ? (
                  <span>⏳</span>
                ) : resource.isActive ? (
                  <span>⏸️</span>
                ) : (
                  <span>▶️</span>
                )}
                {actionLoading ? 'Processing...' : (resource.isActive ? 'Deactivate' : 'Activate')}
              </button>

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
                Delete Resource
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
