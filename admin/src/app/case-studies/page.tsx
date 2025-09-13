"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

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

export default function CaseStudiesPage() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [createSuccess, setCreateSuccess] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'published' | 'draft' | 'archived'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');

  // Create form state
  const [createForm, setCreateForm] = useState({
    title: '',
    description: '',
    content: '',
    industry: '',
    clientName: '',
    projectDuration: '',
    budget: '',
    results: '',
    challenges: '',
    solutions: '',
    tags: '',
    status: 'draft' as 'draft' | 'published' | 'archived',
    featured: false
  });

  useEffect(() => {
    fetchCaseStudies();
  }, []);

  const fetchCaseStudies = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch("http://localhost:5001/api/admin/case-studies", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error("Failed to fetch case studies");
      const data = await res.json();
      setCaseStudies(Array.isArray(data) ? data : data.data || []);
    } catch (err: any) {
      setError(err.message || "Failed to fetch case studies");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCaseStudy = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setCreating(true);
    setCreateError(null);
    setCreateSuccess(null);

    try {
      // Parse tags if provided as comma-separated string
      const tagsArray = createForm.tags ? createForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];

      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const res = await fetch("http://localhost:5001/api/admin/case-studies", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          ...createForm,
          tags: tagsArray
        })
      });

      if (!res.ok) throw new Error("Failed to create case study");
      
      setCreateSuccess("Case study created successfully!");
      setCreateForm({
        title: '',
        description: '',
        content: '',
        industry: '',
        clientName: '',
        projectDuration: '',
        budget: '',
        results: '',
        challenges: '',
        solutions: '',
        tags: '',
        status: 'draft',
        featured: false
      });
      setShowCreateModal(false);
      fetchCaseStudies(); // Refresh the list
    } catch (err: any) {
      setCreateError(err.message || "Failed to create case study");
    } finally {
      setCreating(false);
    }
  };

  // Filter and search case studies
  const filteredCaseStudies = caseStudies.filter(caseStudy => {
    const matchesFilter = filter === 'all' || caseStudy.status === filter;
    const matchesSearch = searchTerm === '' || 
      caseStudy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseStudy.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseStudy.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseStudy.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseStudy.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesIndustry = selectedIndustry === 'all' || caseStudy.industry === selectedIndustry;
    return matchesFilter && matchesSearch && matchesIndustry;
  });

  const industries = Array.from(new Set(caseStudies.map(cs => cs.industry))).filter(Boolean);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      published: { color: 'bg-green-100 text-green-800', label: 'Published' },
      draft: { color: 'bg-yellow-100 text-yellow-800', label: 'Draft' },
      archived: { color: 'bg-gray-100 text-gray-800', label: 'Archived' }
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div style={{ padding: 32 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Case Studies Management</h1>
          <p style={{ color: '#666', fontSize: 16 }}>Create and manage case studies for your portfolio</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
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
          <span>➕</span> Create Case Study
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
            placeholder="Search case studies..."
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

        {/* Industry Filter */}
        <select
          value={selectedIndustry}
          onChange={(e) => setSelectedIndustry(e.target.value)}
          style={{
            padding: '12px 16px',
            border: '1px solid #e5e7eb',
            borderRadius: 8,
            fontSize: 16,
            outline: 'none',
            minWidth: 150
          }}
        >
          <option value="all">All Industries</option>
          {industries.map(industry => (
            <option key={industry} value={industry}>{industry}</option>
          ))}
        </select>

        {/* Status Filter */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { key: 'all', label: 'All', count: caseStudies.length },
            { key: 'published', label: 'Published', count: caseStudies.filter(cs => cs.status === 'published').length },
            { key: 'draft', label: 'Draft', count: caseStudies.filter(cs => cs.status === 'draft').length },
            { key: 'archived', label: 'Archived', count: caseStudies.filter(cs => cs.status === 'archived').length }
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

      {/* Case Studies List */}
      <div style={{ 
        background: '#fff', 
        borderRadius: 16, 
        boxShadow: '0 2px 12px #2563eb11', 
        padding: 24, 
        minHeight: 200 
      }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ fontSize: 18, color: '#666' }}>Loading case studies...</div>
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ color: 'red', fontSize: 18 }}>{error}</div>
          </div>
        ) : filteredCaseStudies.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ color: '#888', fontSize: 18 }}>No case studies found.</div>
            <div style={{ color: '#aaa', fontSize: 14, marginTop: 8 }}>
              {searchTerm || selectedIndustry !== 'all' || filter !== 'all' 
                ? 'Try adjusting your search or filter criteria' 
                : 'Create your first case study to get started'}
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 20 }}>
            {filteredCaseStudies.map(caseStudy => (
              <div
                key={caseStudy._id}
                style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: 12,
                  padding: 24,
                  background: '#fff',
                  transition: 'all 0.2s',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                      <h3 style={{ fontSize: 20, fontWeight: 700, color: '#111', margin: 0 }}>
                        {caseStudy.title}
                      </h3>
                      {caseStudy.featured && (
                        <span style={{
                          padding: '4px 8px',
                          background: '#fbbf24',
                          color: '#92400e',
                          borderRadius: 6,
                          fontSize: 12,
                          fontWeight: 600
                        }}>
                          ⭐ Featured
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center', fontSize: 14, color: '#666', marginBottom: 12 }}>
                      <span><strong>Client:</strong> {caseStudy.clientName}</span>
                      <span>•</span>
                      <span><strong>Industry:</strong> {caseStudy.industry}</span>
                      <span>•</span>
                      <span><strong>Duration:</strong> {caseStudy.projectDuration}</span>
                      <span>•</span>
                      <span><strong>Budget:</strong> {caseStudy.budget}</span>
                    </div>
                    <p style={{ color: '#666', fontSize: 14, lineHeight: 1.5, marginBottom: 16 }}>
                      {caseStudy.description}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    {getStatusBadge(caseStudy.status)}
                    <Link
                      href={`/case-studies/${caseStudy._id}`}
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
                
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  {caseStudy.tags.map(tag => (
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

      {/* Create Modal */}
      {showCreateModal && (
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
            maxWidth: 800,
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24 }}>Create New Case Study</h2>
            
            <form onSubmit={handleCreateCaseStudy}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={createForm.title}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, title: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      fontSize: 16,
                      outline: 'none'
                    }}
                    placeholder="Enter case study title"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={createForm.clientName}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, clientName: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      fontSize: 16,
                      outline: 'none'
                    }}
                    placeholder="Enter client name"
                  />
                </div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                  Description *
                </label>
                <textarea
                  required
                  value={createForm.description}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, description: e.target.value }))}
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
                  placeholder="Enter case study description"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginBottom: 20 }}>
                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                    Industry
                  </label>
                  <input
                    type="text"
                    value={createForm.industry}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, industry: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      fontSize: 16,
                      outline: 'none'
                    }}
                    placeholder="e.g., Technology, Healthcare"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                    Project Duration
                  </label>
                  <input
                    type="text"
                    value={createForm.projectDuration}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, projectDuration: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      fontSize: 16,
                      outline: 'none'
                    }}
                    placeholder="e.g., 3 months, 6 weeks"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                    Budget
                  </label>
                  <input
                    type="text"
                    value={createForm.budget}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, budget: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      fontSize: 16,
                      outline: 'none'
                    }}
                    placeholder="e.g., $50,000, Confidential"
                  />
                </div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                  Content *
                </label>
                <textarea
                  required
                  value={createForm.content}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, content: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 16,
                    outline: 'none',
                    minHeight: 200,
                    resize: 'vertical'
                  }}
                  placeholder="Enter detailed case study content"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                    Challenges
                  </label>
                  <textarea
                    value={createForm.challenges}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, challenges: e.target.value }))}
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
                    placeholder="Describe the challenges faced"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                    Solutions
                  </label>
                  <textarea
                    value={createForm.solutions}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, solutions: e.target.value }))}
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
                    placeholder="Describe the solutions implemented"
                  />
                </div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                  Results
                </label>
                <textarea
                  value={createForm.results}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, results: e.target.value }))}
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
                  placeholder="Describe the results achieved"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={createForm.tags}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, tags: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      fontSize: 16,
                      outline: 'none'
                    }}
                    placeholder="e.g., web development, e-commerce, mobile app"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>
                    Status
                  </label>
                  <select
                    value={createForm.status}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, status: e.target.value as any }))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      fontSize: 16,
                      outline: 'none'
                    }}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: '#374151' }}>
                  <input
                    type="checkbox"
                    checked={createForm.featured}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, featured: e.target.checked }))}
                    style={{ width: 16, height: 16 }}
                  />
                  Featured Case Study
                </label>
              </div>

              {createError && (
                <div style={{ 
                  background: '#fee2e2', 
                  color: '#dc2626', 
                  padding: 12, 
                  borderRadius: 8, 
                  marginBottom: 16,
                  fontSize: 14
                }}>
                  {createError}
                </div>
              )}

              {createSuccess && (
                <div style={{ 
                  background: '#dcfce7', 
                  color: '#166534', 
                  padding: 12, 
                  borderRadius: 8, 
                  marginBottom: 16,
                  fontSize: 14
                }}>
                  {createSuccess}
                </div>
              )}

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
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
                  disabled={creating}
                  style={{
                    padding: '12px 24px',
                    border: 'none',
                    borderRadius: 8,
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: creating ? 'not-allowed' : 'pointer',
                    background: creating ? '#9ca3af' : 'linear-gradient(90deg, #2563eb 60%, #60a5fa 100%)',
                    color: '#fff',
                    opacity: creating ? 0.7 : 1
                  }}
                >
                  {creating ? 'Creating...' : 'Create Case Study'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
