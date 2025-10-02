"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from 'lucide-react';

interface Brand {
  _id: string;
  name: string;
  username?: string;
  email?: string;
  contactInfo?: { email?: string };
  profileImage?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  userId?: string;
  // Add other fields as needed
}

export default function BrandListPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [filteredBrands, setFilteredBrands] = useState<Brand[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const router = useRouter();

  useEffect(() => {
    async function fetchBrands() {
      try {
        const res = await fetch("http://localhost:5001/api/brand-profiles/all");
        if (!res.ok) throw new Error("Failed to fetch brands");
        const data = await res.json();
        // Sort brands by date (newest first)
        const sortedBrands = (data.data || []).sort((a: Brand, b: Brand) => {
          const dateA = new Date(a.createdAt || a.updatedAt || 0).getTime();
          const dateB = new Date(b.createdAt || b.updatedAt || 0).getTime();
          return dateB - dateA; // Newest first
        });
        setBrands(sortedBrands);
        setFilteredBrands(sortedBrands);
      } catch (err: any) {
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    fetchBrands();
  }, []);

  // Search functionality
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page when searching
    
    if (!query.trim()) {
      setFilteredBrands(brands);
      return;
    }
    
    const lowercaseQuery = query.toLowerCase();
    const filtered = brands.filter(brand => 
      brand.name?.toLowerCase().includes(lowercaseQuery) ||
      brand.username?.toLowerCase().includes(lowercaseQuery) ||
      brand.email?.toLowerCase().includes(lowercaseQuery) ||
      brand.contactInfo?.email?.toLowerCase().includes(lowercaseQuery) ||
      brand.status?.toLowerCase().includes(lowercaseQuery) ||
      brand.userId?.toLowerCase().includes(lowercaseQuery) ||
      brand._id?.toLowerCase().includes(lowercaseQuery)
    );
    // Maintain sorting order (newest first) for filtered results
    const sortedFiltered = filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt || 0).getTime();
      const dateB = new Date(b.createdAt || b.updatedAt || 0).getTime();
      return dateB - dateA; // Newest first
    });
    setFilteredBrands(sortedFiltered);
  };

  // Pagination logic
  const totalPages = Math.ceil(filteredBrands.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBrands = filteredBrands.slice(startIndex, endIndex);

  // Pagination handlers
  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  if (loading) return <div>Loading brands...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div style={{ padding: 32 }}>
      <style>{`
        @media (max-width: 768px) {
          .brands-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .brand-card {
            padding: 16px !important;
          }
          .brand-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
          .brand-info-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
        }
        @media (max-width: 480px) {
          .brand-card {
            margin: 0 -8px;
            border-radius: 12px !important;
          }
        }
      `}</style>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>
        All Brands {searchQuery && `(${filteredBrands.length} of ${brands.length})`}
        {!searchQuery && `(${brands.length} total)`}
      </h1>
      
      {/* Search Bar */}
      <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 400 }}>
          <Search size={20} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
          <input
            type="text"
            placeholder="Search brands..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 12px 12px 44px',
              border: '1px solid #d1d5db',
              borderRadius: 8,
              fontSize: 16,
              outline: 'none',
              transition: 'border-color 0.2s',
              background: '#fff'
            }}
            onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
            onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
          />
        </div>
        {searchQuery && (
          <button
            onClick={() => handleSearch('')}
            style={{
              background: '#f3f4f6',
              border: 'none',
              borderRadius: 8,
              padding: '8px 12px',
              cursor: 'pointer',
              color: '#6b7280',
              fontSize: 14,
              fontWeight: 500
            }}
          >
            Clear
          </button>
        )}
      </div>
      
      {/* Brands Grid */}
      <div className="brands-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', 
        gap: 24,
        marginBottom: 24
      }}>
        {currentBrands.length === 0 ? (
          <div style={{ 
            gridColumn: '1 / -1', 
            textAlign: 'center', 
            padding: 60, 
            color: '#666',
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 2px 12px #e5e7eb'
          }}>
            <div style={{ fontSize: 18, marginBottom: 8, color: '#374151' }}>
              {searchQuery ? 'No brands match your search' : 'No brands found'}
            </div>
            <div style={{ fontSize: 14, color: '#6b7280' }}>
              {searchQuery ? 'Try adjusting your search terms' : 'No brand data available'}
            </div>
          </div>
        ) : (
          currentBrands.map(brand => (
            <div key={brand._id} className="brand-card" style={{
              background: '#fff',
              borderRadius: 16,
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              padding: 24,
              border: '1px solid #f1f5f9',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.12)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
            }}
            onClick={() => router.push(`/brand/${brand._id}`)}>
              
              {/* Header Section */}
              <div className="brand-header" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <img 
                  src={brand.profileImage || '/avatars/placeholder-1.svg'} 
                  alt={brand.name} 
                  style={{ 
                    width: 64, 
                    height: 64, 
                    borderRadius: '50%', 
                    objectFit: 'cover', 
                    background: '#f3f4f6',
                    border: '3px solid #fff',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    fontSize: 20, 
                    fontWeight: 700, 
                    margin: 0, 
                    marginBottom: 4,
                    color: '#1e40af',
                    lineHeight: 1.2
                  }}>
                    {brand.name}
                  </h3>
                  <div style={{ 
                    fontSize: 14, 
                    color: '#6b7280',
                    fontWeight: 500
                  }}>
                    @{brand.username || 'No username'}
                  </div>
                </div>
                  <span style={{
                    background: brand.status === 'inactive' ? '#fee2e2' : '#d1fae5',
                    color: brand.status === 'inactive' ? '#b91c1c' : '#059669',
                  padding: '6px 12px',
                  borderRadius: 20,
                  fontWeight: 600,
                  fontSize: 12,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  {brand.status || 'Active'}
                </span>
              </div>

              {/* Information Grid */}
              <div className="brand-info-grid" style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: 16,
                marginBottom: 20
              }}>
                <div>
                  <div style={{ 
                    fontSize: 12, 
                    fontWeight: 600, 
                    color: '#6b7280',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    marginBottom: 4
                  }}>
                    Email Address
                  </div>
                  <div style={{ 
                    fontSize: 14, 
                    color: '#374151',
                    wordBreak: 'break-word'
                  }}>
                    {brand.contactInfo?.email || brand.email || 'Not provided'}
                  </div>
                </div>

                <div>
                  <div style={{ 
                    fontSize: 12, 
                    fontWeight: 600, 
                    color: '#6b7280',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    marginBottom: 4
                  }}>
                    Date Joined
                  </div>
                  <div style={{ fontSize: 14, color: '#374151' }}>
                    {brand.createdAt ? (
                      <div>
                        <div style={{ fontWeight: 600, color: '#2563eb' }}>
                          {new Date(brand.createdAt).toLocaleDateString()}
                        </div>
                        <div style={{ fontSize: 12, color: '#6b7280' }}>
                          {new Date(brand.createdAt).toLocaleTimeString()}
                        </div>
                      </div>
                    ) : 'Unknown'}
                  </div>
                </div>
              </div>

              {/* ID Information */}
              <div style={{ 
                background: '#f8fafc', 
                borderRadius: 8, 
                padding: 12,
                marginBottom: 16
              }}>
                <div style={{ 
                  fontSize: 12, 
                  fontWeight: 600, 
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: 8
                }}>
                  Identifiers
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ fontSize: 12, color: '#374151' }}>
                    <span style={{ fontWeight: 600 }}>User ID:</span> 
                    <span style={{ fontFamily: 'monospace', marginLeft: 8 }}>
                      {brand.userId ? `${brand.userId.substring(0, 12)}...` : 'N/A'}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: '#374151' }}>
                    <span style={{ fontWeight: 600 }}>Brand ID:</span> 
                    <span style={{ fontFamily: 'monospace', marginLeft: 8 }}>
                      {brand._id ? `${brand._id.substring(0, 12)}...` : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button style={{ 
                width: '100%',
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                color: '#fff', 
                border: 'none', 
                borderRadius: 10, 
                padding: '12px 20px', 
                fontWeight: 600, 
                fontSize: 14, 
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(37, 99, 235, 0.3)',
                transition: 'all 0.2s ease',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(37, 99, 235, 0.3)';
              }}>
                View Brand Details
              </button>
            </div>
          ))
        )}
      </div>
      
      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          gap: 8, 
          marginTop: 24,
          padding: '16px 0'
        }}>
          <button
            onClick={goToPreviousPage}
            disabled={currentPage === 1}
            style={{
              padding: '8px 16px',
              border: '1px solid #d1d5db',
              borderRadius: 8,
              background: currentPage === 1 ? '#f9fafb' : '#fff',
              color: currentPage === 1 ? '#9ca3af' : '#374151',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
              fontSize: 14,
              fontWeight: 500
            }}
          >
            Previous
          </button>
          
          {/* Page Numbers */}
          <div style={{ display: 'flex', gap: 4 }}>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              
              return (
                <button
                  key={pageNum}
                  onClick={() => goToPage(pageNum)}
                  style={{
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: 8,
                    background: currentPage === pageNum ? '#2563eb' : '#fff',
                    color: currentPage === pageNum ? '#fff' : '#374151',
                    cursor: 'pointer',
                    fontSize: 14,
                    fontWeight: 500,
                    minWidth: 40
                  }}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
          
          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            style={{
              padding: '8px 16px',
              border: '1px solid #d1d5db',
              borderRadius: 8,
              background: currentPage === totalPages ? '#f9fafb' : '#fff',
              color: currentPage === totalPages ? '#9ca3af' : '#374151',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
              fontSize: 14,
              fontWeight: 500
            }}
          >
            Next
          </button>
        </div>
      )}
      
      {/* Pagination Info */}
      <div style={{ 
        textAlign: 'center', 
        marginTop: 16, 
        color: '#6b7280', 
                    fontSize: 14
                  }}>
        Showing {startIndex + 1} to {Math.min(endIndex, filteredBrands.length)} of {filteredBrands.length} brands
        {totalPages > 1 && ` (Page ${currentPage} of ${totalPages})`}
      </div>
    </div>
  );
} 