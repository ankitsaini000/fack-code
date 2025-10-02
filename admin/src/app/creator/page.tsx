"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Creator {
  _id: string;
  userId: {
    _id?: string;
    fullName?: string;
    email?: string;
    avatar?: string;
    username?: string;
    createdAt?: string;
  };
  username?: string;
  personalInfo?: {
    username?: string;
    profileImage?: string;
  };
  professionalInfo?: {
    title?: string;
    categories?: string[];
  };
  socialMedia?: {
    totalReach?: number;
  };
  status?: string;
  createdAt?: string;
}

export default function CreatorPage() {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [filteredCreators, setFilteredCreators] = useState<Creator[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    async function fetchCreators() {
      setLoading(true);
      setError(null);
      try {
        // Fetch all creators by setting a high limit to get all records
        const res = await fetch('http://localhost:5001/api/creators/creators?limit=1000');
        const data = await res.json();
        const creatorsData = data.data || [];
        setCreators(creatorsData);
        setFilteredCreators(creatorsData);
        setTotalCount(data.count || 0);
        console.log(`Fetched ${creatorsData.length} creators out of ${data.count || 0} total`);
      } catch (err) {
        setError("Failed to fetch creators");
        console.error("Error fetching creators:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCreators();
  }, []);

  // Search filtering effect
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredCreators(creators);
    } else {
      const filtered = creators.filter((creator) => {
        const username = creator.userId?.username || creator.personalInfo?.username || creator.username || "";
        const fullName = creator.userId?.fullName || "";
        const email = creator.userId?.email || "";
        const searchLower = searchTerm.toLowerCase();
        
        return (
          username.toLowerCase().includes(searchLower) ||
          fullName.toLowerCase().includes(searchLower) ||
          email.toLowerCase().includes(searchLower)
        );
      });
      setFilteredCreators(filtered);
    }
  }, [searchTerm, creators]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const clearSearch = () => {
    setSearchTerm("");
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, margin: 0 }}>All Creators</h1>
        {!loading && totalCount > 0 && (
          <div style={{ 
            background: '#f3f4f6', 
            padding: '8px 16px', 
            borderRadius: 8, 
            fontSize: 14, 
            color: '#6b7280',
            fontWeight: 500
          }}>
            {searchTerm 
              ? `Showing ${filteredCreators.length} of ${totalCount} creators` 
              : `Showing ${creators.length} of ${totalCount} creators`
            }
          </div>
        )}
      </div>
      
      {/* Search Input */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ position: 'relative', maxWidth: 400 }}>
          <input
            type="text"
            placeholder="Search creators by name, username, or email..."
            value={searchTerm}
            onChange={handleSearchChange}
            style={{
              width: '100%',
              padding: '12px 16px 12px 44px',
              border: '2px solid #e5e7eb',
              borderRadius: 12,
              fontSize: 16,
              background: '#fff',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              outline: 'none'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#2563eb';
              e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
            }}
          />
          <div style={{
            position: 'absolute',
            left: 16,
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#6b7280',
            fontSize: 18
          }}>
            🔍
          </div>
          {searchTerm && (
            <button
              onClick={clearSearch}
              style={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: '#6b7280',
                cursor: 'pointer',
                fontSize: 18,
                padding: 4,
                borderRadius: 4,
                transition: 'color 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.color = '#374151'}
              onMouseOut={(e) => e.currentTarget.style.color = '#6b7280'}
            >
              ✕
            </button>
          )}
        </div>
        {searchTerm && (
          <div style={{ 
            marginTop: 8, 
            fontSize: 14, 
            color: '#6b7280',
            fontWeight: 500
          }}>
            {filteredCreators.length === 0 
              ? `No creators found for "${searchTerm}"`
              : `Found ${filteredCreators.length} creator${filteredCreators.length === 1 ? '' : 's'} matching "${searchTerm}"`
            }
          </div>
        )}
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: 40, fontSize: 20 }}>Loading...</div>
      ) : error ? (
        <div style={{ color: "#e00", textAlign: "center", padding: 40, fontSize: 20 }}>{error}</div>
      ) : filteredCreators.length === 0 && searchTerm ? (
        <div style={{ 
          textAlign: "center", 
          padding: 60, 
          background: "#fff", 
          borderRadius: 16, 
          boxShadow: "0 2px 16px #2563eb11" 
        }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <h3 style={{ fontSize: 20, fontWeight: 600, color: "#374151", marginBottom: 8 }}>
            No creators found
          </h3>
          <p style={{ color: "#6b7280", fontSize: 16, marginBottom: 16 }}>
            No creators match your search for "{searchTerm}"
          </p>
          <button
            onClick={clearSearch}
            style={{
              background: '#2563eb',
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              padding: '10px 20px',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              boxShadow: '0 2px 4px rgba(37, 99, 235, 0.2)',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#1d4ed8'}
            onMouseOut={(e) => e.currentTarget.style.background = '#2563eb'}
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div style={{ overflowX: "auto", borderRadius: 16, boxShadow: "0 2px 16px #2563eb11", background: "#fff" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 800 }}>
            <thead>
              <tr style={{ background: "#f3f4f6" }}>
                <th style={thStyle}>Avatar</th>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Username</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Date Joined</th>
                <th style={thStyle}>User ID</th>
                <th style={thStyle}>Creator ID</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCreators.map((creator) => {
                const username = creator.userId?.username || creator.personalInfo?.username || creator.username;
                console.log('Creator row:', creator); // Debug log
                return (
                  <tr key={creator._id} style={{ borderBottom: "1px solid #e5e7eb", transition: "background 0.2s", cursor: "pointer" }}
                    onMouseOver={e => (e.currentTarget.style.background = '#f1f5f9')}
                    onMouseOut={e => (e.currentTarget.style.background = '#fff')}
                  >
                    <td style={tdStyle}>
                      <img
                        src={
                          creator.userId?.avatar ||
                          creator.personalInfo?.profileImage ||
                          "/avatars/placeholder-1.svg"
                        }
                        alt="avatar"
                        style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", boxShadow: "0 2px 8px #2563eb22" }}
                      />
                    </td>
                    <td style={tdStyle}>{creator.userId?.fullName || "-"}</td>
                    <td style={tdStyle}>{username || "-"}</td>
                    <td style={tdStyle}>{creator.userId?.email || "-"}</td>
                    <td style={tdStyle}><span style={{
                      display: "inline-block",
                      padding: "4px 14px",
                      borderRadius: 8,
                      background: creator.status === "published" ? "#d1fae5" : "#fef3c7",
                      color: creator.status === "published" ? "#059669" : "#b45309",
                      fontWeight: 600,
                      fontSize: 14
                    }}>{creator.status || "-"}</span></td>
                    <td style={tdStyle}>{new Date(creator.userId?.createdAt || creator.createdAt || Date.now()).toLocaleDateString()}</td>
                    <td style={tdStyle}>{creator.userId?._id || '-'}</td>
                    <td style={tdStyle}>{creator._id}</td>
                    <td style={tdStyle}>
                      {username ? (
                        <button
                          style={{
                            background: '#2563eb',
                            color: '#fff',
                            border: 'none',
                            borderRadius: 6,
                            padding: '6px 18px',
                            fontWeight: 600,
                            fontSize: 14,
                            cursor: 'pointer',
                            boxShadow: '0 1px 4px #2563eb22',
                            transition: 'background 0.2s'
                          }}
                          onClick={() => router.push(`/creator/${username}`)}
                        >
                          View
                        </button>
                      ) : (
                        <span style={{ color: '#aaa', fontStyle: 'italic' }}>No username</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <style>{`
        @media (max-width: 900px) {
          table { min-width: 600px; }
          th, td { font-size: 14px !important; padding: 10px 6px !important; }
        }
        @media (max-width: 600px) {
          table { min-width: 400px; }
          th, td { font-size: 12px !important; padding: 8px 4px !important; }
        }
        table {
          border-radius: 16px;
          overflow: hidden;
        }
        thead tr {
          border-radius: 16px 16px 0 0;
        }
        tbody tr:hover {
          background: #f1f5f9 !important;
        }
        th, td {
          border-right: 1px solid #f3f4f6;
        }
        th:last-child, td:last-child {
          border-right: none;
        }
      `}</style>
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: "16px 12px",
  fontWeight: 700,
  fontSize: 16,
  color: "#18181b",
  background: "#f3f4f6",
  textAlign: "left",
  borderBottom: "2px solid #e5e7eb"
};

const tdStyle: React.CSSProperties = {
  padding: "14px 12px",
  fontWeight: 500,
  fontSize: 15,
  color: "#222",
  background: "#fff",
  textAlign: "left"
}; 