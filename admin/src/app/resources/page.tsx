"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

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

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Upload form state
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: '',
    tags: '',
    file: null as File | null
  });

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch("http://localhost:5001/api/admin/resources", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error("Failed to fetch resources");
      const data = await res.json();
      setResources(Array.isArray(data) ? data : data.data || []);
    } catch (err: any) {
      setError(err.message || "Failed to fetch resources");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.file) {
      setUploadError("Please select a file to upload");
      return;
    }

    setUploading(true);
    setUploadError(null);
    setUploadSuccess(null);

    try {
      const formData = new FormData();
      formData.append('title', uploadForm.title);
      formData.append('description', uploadForm.description);
      formData.append('category', uploadForm.category);
      formData.append('tags', uploadForm.tags);
      formData.append('file', uploadForm.file);

      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch("http://localhost:5001/api/admin/resources", {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData
      });

      if (!res.ok) throw new Error("Failed to upload resource");
      
      setUploadSuccess("Resource uploaded successfully!");
      setUploadForm({ title: '', description: '', category: '', tags: '', file: null });
      setShowUploadModal(false);
      fetchResources(); // Refresh the list
    } catch (err: any) {
      setUploadError(err.message || "Failed to upload resource");
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setUploadForm(prev => ({ ...prev, file }));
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

  // Filter and search resources
  const filteredResources = resources.filter(resource => {
    const matchesFilter = filter === 'all' || 
      (filter === 'active' && resource.isActive) || 
      (filter === 'inactive' && !resource.isActive);
    
    const matchesSearch = searchTerm === '' || 
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    
    return matchesFilter && matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(resources.map(r => r.category))).filter(Boolean);

  return (
    <div style={{ padding: 32 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Resources Management</h1>
          <p style={{ color: '#666', fontSize: 16 }}>Upload and manage resources for users</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          style={{
            background: 'linear-gradient(90deg, #2563eb 60%, #60a5fa 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: 12,
            padding: '12px 24px',
            fontWeight: 700,
            fontSize: 16,
            cursor: 'pointer',
            boxShadow: '0 2px 12px #2563eb22',
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}
        >
          <span>📤</span> Upload Resource
        </button>
      </div>

      {/* Filters */}
      <div style={{ 
        background: '#fff', 
        borderRadius: 16, 
        boxShadow: '0 2px 12px #2563eb11', 
        padding: 24, 
        marginBottom: 24,
        display: 'flex',
        gap: 16,
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        {/* Search */}
        <div style={{ flex: 1, minWidth: 300 }}>
          <input
            type="text"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '1px solid #e5e7eb',
              borderRadius: 8,
              fontSize: 16,
              outline: 'none',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#2563eb'}
            onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
          />
        </div>

        {/* Category Filter */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: '12px 16px',
            border: '1px solid #e5e7eb',
            borderRadius: 8,
            fontSize: 16,
            outline: 'none',
            minWidth: 150
          }}
        >
          <option value="all">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        {/* Status Filter */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { key: 'all', label: 'All', count: resources.length },
            { key: 'active', label: 'Active', count: resources.filter(r => r.isActive).length },
            { key: 'inactive', label: 'Inactive', count: resources.filter(r => !r.isActive).length }
          ].map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => setFilter(key as any)}
              style={{
                padding: '8px 16px',
                border: '1px solid #e5e7eb',
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                background: filter === key ? '#2563eb' : '#fff',
                color: filter === key ? '#fff' : '#666',
                transition: 'all 0.2s'
              }}
            >
              {label} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Resources List */}
      <div style={{ 
        background: '#fff', 
        borderRadius: 16, 
        boxShadow: '0 2px 12px #2563eb11', 
        padding: 24, 
        minHeight: 200 
      }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ fontSize: 18, color: '#666' }}>Loading resources...</div>
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ color: 'red', fontSize: 18 }}>{error}</div>
          </div>
        ) : filteredResources.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ color: '#888', fontSize: 18 }}>No resources found.</div>
            <div style={{ color: '#aaa', fontSize: 14, marginTop: 8 }}>
              {searchTerm || selectedCategory !== 'all' || filter !== 'all' 
                ? 'Try adjusting your search or filter criteria' 
                : 'Upload your first resource to get started'}
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 16 }}>
            {filteredResources.map(resource => (
              <div
                key={resource._id}
                style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: 12,
                  padding: 20,
                  background: resource.isActive ? '#fff' : '#f9fafb',
                  opacity: resource.isActive ? 1 : 0.7,
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ fontSize: 24 }}>{getFileIcon(resource.fileType)}</div>
                    <div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4, color: '#111' }}>
                        {resource.title}
                      </h3>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 14, color: '#666' }}>
                        <span>{resource.fileName}</span>
                        <span>•</span>
                        <span>{formatFileSize(resource.fileSize)}</span>
                        <span>•</span>
                        <span>{new Date(resource.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 600,
                      background: resource.isActive ? '#dcfce7' : '#fee2e2',
                      color: resource.isActive ? '#166534' : '#dc2626'
                    }}>
                      {resource.isActive ? 'Active' : 'Inactive'}
                    </span>
                    <Link
                      href={`/resources/${resource._id}`}
                      style={{
                        color: '#2563eb',
                        textDecoration: 'underline',
                        fontWeight: 600,
                        fontSize: 14
                      }}
                    >
                      View Details
                    </Link>
                  </div>
                </div>
                
                {resource.description && (
                  <p style={{ color: '#666', fontSize: 14, marginBottom: 12, lineHeight: 1.5 }}>
                    {resource.description}
                  </p>
                )}
                
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  {resource.category && (
                    <span style={{
                      padding: '4px 8px',
                      background: '#f3f4f6',
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#374151'
                    }}>
                      {resource.category}
                    </span>
                  )}
                  {resource.tags.map(tag => (
                    <span
                      key={tag}
                      style={{
                        padding: '4px 8px',
                        background: '#e0e7ff',
                        borderRadius: 6,
                        fontSize: 12,
                        fontWeight: 600,
                        color: '#3730a3'
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 16,
            padding: 32,
            width: '90%',
            maxWidth: 600,
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24 }}>Upload New Resource</h2>
            
            <form onSubmit={handleFileUpload}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, title: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 16,
                    outline: 'none'
                  }}
                  placeholder="Enter resource title"
                />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                  Description
                </label>
                <textarea
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 16,
                    outline: 'none',
                    minHeight: 100,
                    resize: 'vertical'
                  }}
                  placeholder="Enter resource description"
                />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                  Category
                </label>
                <input
                  type="text"
                  value={uploadForm.category}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, category: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 16,
                    outline: 'none'
                  }}
                  placeholder="e.g., Documents, Templates, Guides"
                />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={uploadForm.tags}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, tags: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 16,
                    outline: 'none'
                  }}
                  placeholder="e.g., guide, template, tutorial"
                />
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                  File *
                </label>
                <input
                  type="file"
                  required
                  onChange={handleFileChange}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 16,
                    outline: 'none'
                  }}
                />
                {uploadForm.file && (
                  <div style={{ marginTop: 8, fontSize: 14, color: '#666' }}>
                    Selected: {uploadForm.file.name} ({formatFileSize(uploadForm.file.size)})
                  </div>
                )}
              </div>

              {uploadError && (
                <div style={{ 
                  background: '#fee2e2', 
                  color: '#dc2626', 
                  padding: 12, 
                  borderRadius: 8, 
                  marginBottom: 16,
                  fontSize: 14
                }}>
                  {uploadError}
                </div>
              )}

              {uploadSuccess && (
                <div style={{ 
                  background: '#dcfce7', 
                  color: '#166534', 
                  padding: 12, 
                  borderRadius: 8, 
                  marginBottom: 16,
                  fontSize: 14
                }}>
                  {uploadSuccess}
                </div>
              )}

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  style={{
                    padding: '12px 24px',
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: '#fff',
                    color: '#374151'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  style={{
                    padding: '12px 24px',
                    border: 'none',
                    borderRadius: 8,
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: uploading ? 'not-allowed' : 'pointer',
                    background: uploading ? '#9ca3af' : 'linear-gradient(90deg, #2563eb 60%, #60a5fa 100%)',
                    color: '#fff',
                    opacity: uploading ? 0.7 : 1
                  }}
                >
                  {uploading ? 'Uploading...' : 'Upload Resource'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
