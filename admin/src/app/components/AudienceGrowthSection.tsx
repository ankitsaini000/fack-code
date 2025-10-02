import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import React, { useState, useEffect } from 'react';

const TABS = [
  { key: 'activeUsers', label: 'Active Users' },
  { key: 'creators', label: 'Creators Count' },
  { key: 'brands', label: 'Brands Count' },
] as const;

type TabKey = typeof TABS[number]['key'];

const BACKEND_URL = 'http://localhost:5001';
const ENDPOINTS: Record<TabKey, string> = {
  activeUsers: `${BACKEND_URL}/api/stats/active-users/monthly`,
  creators: `${BACKEND_URL}/api/stats/creators/monthly`,
  brands: `${BACKEND_URL}/api/stats/brands/monthly`,
};

export default function AudienceGrowthSection() {
  const [selectedTab, setSelectedTab] = useState<TabKey>('activeUsers');
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState([]);
  const [error, setError] = useState<string | null>(null);
  const [currentValue, setCurrentValue] = useState<number | null>(null);
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [growthPercentage, setGrowthPercentage] = useState<number | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      setChartData([]);
      setCurrentValue(null);
      setPreviousValue(null);
      setGrowthPercentage(null);
      
      try {
        const url = ENDPOINTS[selectedTab];
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch data');
        const result = await response.json();
        const data = result.data || [];
        setChartData(data);
        
        // Calculate current and previous values
        if (data.length >= 2) {
          const current = data[data.length - 1]?.value || 0;
          const previous = data[data.length - 2]?.value || 0;
          
          setCurrentValue(current);
          setPreviousValue(previous);
          
          // Calculate growth percentage
          if (previous > 0) {
            const growth = ((current - previous) / previous) * 100;
            setGrowthPercentage(growth);
          } else {
            setGrowthPercentage(current > 0 ? 100 : 0);
          }
        } else if (data.length === 1) {
          setCurrentValue(data[0]?.value || 0);
          setPreviousValue(0);
          setGrowthPercentage(data[0]?.value > 0 ? 100 : 0);
        }
      } catch (err) {
        setError('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [selectedTab]);

  return (
    <div className="mobile-card mobile-compact growth-analytics-mobile" style={{
      background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
      borderRadius: 20,
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)',
      padding: 32,
      marginBottom: 32,
      width: '100%',
      maxWidth: '100%',
      border: '1px solid #e2e8f0'
    }}>
      <div className="growth-header mobile-flex-col" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 32,
        flexWrap: 'wrap',
        gap: 16
      }}>
        <div>
          <h3 className="growth-title mobile-text-lg" style={{ 
            fontSize: 24, 
            fontWeight: 800, 
            color: '#1e293b', 
            margin: 0, 
            marginBottom: 8 
          }}>
            Growth Analytics
          </h3>
          <p className="growth-subtitle mobile-text-sm" style={{ 
            fontSize: 14, 
            color: '#64748b', 
            margin: 0 
          }}>
            Track your platform's growth over time
          </p>
        </div>
        
        <div className="growth-tabs mobile-flex-wrap" style={{ display: 'flex', gap: 8 }}>
          {TABS.map(tab => (
            <button
              key={tab.key}
              className="growth-tab mobile-btn mobile-btn-sm"
              style={{
                background: selectedTab === tab.key 
                  ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)' 
                  : '#f8fafc',
                border: selectedTab === tab.key ? 'none' : '1px solid #e2e8f0',
                borderRadius: 12,
                padding: '12px 24px',
                fontWeight: 600,
                color: selectedTab === tab.key ? '#fff' : '#64748b',
                fontSize: 14,
                cursor: 'pointer',
                boxShadow: selectedTab === tab.key 
                  ? '0 4px 12px rgba(37, 99, 235, 0.3)' 
                  : '0 2px 4px rgba(0, 0, 0, 0.05)',
                outline: 'none',
                transition: 'all 0.2s ease',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
              onClick={() => setSelectedTab(tab.key)}
              onMouseEnter={(e) => {
                if (selectedTab !== tab.key) {
                  e.currentTarget.style.background = '#f1f5f9';
                  e.currentTarget.style.borderColor = '#cbd5e1';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedTab !== tab.key) {
                  e.currentTarget.style.background = '#f8fafc';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Numbers Display Section */}
      {!loading && !error && (currentValue !== null || previousValue !== null) && (
        <div className="growth-stats mobile-grid-1" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 20,
          marginBottom: 32,
          padding: '24px',
          background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
          borderRadius: 16,
          border: '1px solid #e2e8f0'
        }}>
          {/* Current Value */}
          <div className="growth-stat-card mobile-card mobile-compact" style={{
            textAlign: 'center',
            padding: '20px',
            background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
            borderRadius: 12,
            color: '#fff',
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
          }}>
            <div className="growth-stat-label mobile-text-sm" style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, opacity: 0.9 }}>
              Current {selectedTab === 'activeUsers' ? 'Active Users' : selectedTab === 'creators' ? 'Creators' : 'Brands'}
            </div>
            <div className="growth-stat-value mobile-text-lg" style={{ fontSize: 32, fontWeight: 800, marginBottom: 4 }}>
              {currentValue?.toLocaleString() || '0'}
            </div>
            <div className="growth-stat-subtitle mobile-text-xs" style={{ fontSize: 12, opacity: 0.8 }}>
              Latest Month
            </div>
          </div>

          {/* Previous Value */}
          <div className="growth-stat-card mobile-card mobile-compact" style={{
            textAlign: 'center',
            padding: '20px',
            background: '#f8fafc',
            borderRadius: 12,
            color: '#64748b',
            border: '1px solid #e2e8f0'
          }}>
            <div className="growth-stat-label mobile-text-sm" style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>
              Previous Month
            </div>
            <div className="growth-stat-value mobile-text-base" style={{ fontSize: 28, fontWeight: 700, marginBottom: 4, color: '#374151' }}>
              {previousValue?.toLocaleString() || '0'}
            </div>
            <div className="growth-stat-subtitle mobile-text-xs" style={{ fontSize: 12, color: '#9ca3af' }}>
              Comparison Base
            </div>
          </div>

          {/* Growth Percentage */}
          <div className="growth-stat-card mobile-card mobile-compact" style={{
            textAlign: 'center',
            padding: '20px',
            background: growthPercentage && growthPercentage >= 0 
              ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' 
              : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            borderRadius: 12,
            color: '#fff',
            boxShadow: growthPercentage && growthPercentage >= 0 
              ? '0 4px 12px rgba(16, 185, 129, 0.3)' 
              : '0 4px 12px rgba(239, 68, 68, 0.3)'
          }}>
            <div className="growth-stat-label mobile-text-sm" style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, opacity: 0.9 }}>
              Growth Rate
            </div>
            <div className="growth-stat-value mobile-text-lg" style={{ fontSize: 32, fontWeight: 800, marginBottom: 4 }}>
              {growthPercentage !== null ? 
                `${growthPercentage >= 0 ? '+' : ''}${growthPercentage.toFixed(1)}%` : 
                '0%'
              }
            </div>
            <div className="growth-stat-subtitle mobile-text-xs" style={{ fontSize: 12, opacity: 0.8 }}>
              Month over Month
            </div>
          </div>

          {/* Change Amount */}
          <div className="growth-stat-card mobile-card mobile-compact" style={{
            textAlign: 'center',
            padding: '20px',
            background: '#ffffff',
            borderRadius: 12,
            color: '#374151',
            border: '2px solid #e2e8f0'
          }}>
            <div className="growth-stat-label mobile-text-sm" style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: '#64748b' }}>
              Net Change
            </div>
            <div className="growth-stat-value mobile-text-base" style={{ 
              fontSize: 28, 
              fontWeight: 700, 
              marginBottom: 4,
              color: currentValue && previousValue && (currentValue - previousValue) >= 0 ? '#10b981' : '#ef4444'
            }}>
              {currentValue !== null && previousValue !== null ? 
                `${(currentValue - previousValue) >= 0 ? '+' : ''}${(currentValue - previousValue).toLocaleString()}` : 
                '0'
              }
            </div>
            <div className="growth-stat-subtitle mobile-text-xs" style={{ fontSize: 12, color: '#9ca3af' }}>
              Absolute Change
            </div>
          </div>
        </div>
      )}
      
      {loading ? (
        <div style={{ 
          textAlign: 'center', 
          padding: 60, 
          color: '#64748b',
          fontSize: 16,
          fontWeight: 500
        }}>
          <div style={{ 
            display: 'inline-block',
            width: 40,
            height: 40,
            border: '3px solid #e2e8f0',
            borderTop: '3px solid #2563eb',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            marginBottom: 16
          }}></div>
          <div>Loading growth data...</div>
        </div>
      ) : error ? (
        <div style={{ 
          color: '#dc2626', 
          textAlign: 'center', 
          padding: 60,
          background: '#fef2f2',
          borderRadius: 12,
          border: '1px solid #fecaca'
        }}>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>⚠️ Error</div>
          <div>{error}</div>
        </div>
      ) : (
        <div className="mobile-card mobile-compact" style={{
          background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
          borderRadius: 16,
          padding: 24,
          border: '1px solid #e2e8f0'
        }}>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={chartData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
              <defs>
                <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 14, fill: '#64748b', fontWeight: 500 }} 
                axisLine={{ stroke: '#e2e8f0' }}
                tickLine={{ stroke: '#e2e8f0' }}
              />
              <YAxis 
                tick={{ fontSize: 14, fill: '#64748b', fontWeight: 500 }} 
                allowDecimals={false}
                axisLine={{ stroke: '#e2e8f0' }}
                tickLine={{ stroke: '#e2e8f0' }}
              />
              <CartesianGrid 
                strokeDasharray="3 3" 
                vertical={false} 
                stroke="#e2e8f0"
                strokeOpacity={0.5}
              />
              <Tooltip 
                formatter={(value) => [value.toLocaleString(), selectedTab === 'activeUsers' ? 'Active Users' : selectedTab === 'creators' ? 'Creators' : 'Brands']}
                labelStyle={{ color: '#1e293b', fontWeight: 600 }}
                contentStyle={{ 
                  background: '#fff', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: 12,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                  padding: '12px 16px'
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#2563eb"
                strokeWidth={4}
                fillOpacity={1}
                fill="url(#colorGrowth)"
                dot={{ 
                  r: 8, 
                  stroke: '#2563eb', 
                  strokeWidth: 3, 
                  fill: '#fff', 
                  filter: 'drop-shadow(0 4px 12px rgba(37, 99, 235, 0.3))' 
                }}
                activeDot={{ 
                  r: 10, 
                  fill: '#2563eb', 
                  stroke: '#fff', 
                  strokeWidth: 4, 
                  filter: 'drop-shadow(0 4px 16px rgba(37, 99, 235, 0.4))' 
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
} 