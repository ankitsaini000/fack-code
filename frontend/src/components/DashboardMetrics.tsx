import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, Progress, Spin, Alert } from 'antd';
import { UserOutlined, CheckCircleOutlined, ClockCircleOutlined, EyeOutlined } from '@ant-design/icons';
import API from '../services/api';

interface Metrics {
  followers: number;
  totalEarnings: number;
  completedProjects: number;
  responseRate: number;
  tierProgress: number;
  profileViews: number;
  repeatClientRate: number;
  averageResponseTime: number;
  profileCompleteness: number;
  dashboardImpressions: number;
  monthlyGrowth: {
    followers: number;
    earnings: number;
    projects: number;
  };
  influencerTier: string;
  serviceTier: string;
}

const DashboardMetrics: React.FC = () => {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await API.get('/creator-dashboard/metrics');
        setMetrics(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch metrics');
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert
        message="Error"
        description={error}
        type="error"
        showIcon
      />
    );
  }

  if (!metrics) {
    return null;
  }

  return (
    <div className="dashboard-metrics">
      <Row gutter={[16, 16]}>
        {/* Main Stats (uniform mobile layout) */}
        <Col xs={12} sm={12} md={6}>
          <Card 
            size="small"
            style={{ 
              height: '100%',
              minHeight: typeof window !== 'undefined' && window.innerWidth < 640 ? '120px' : 'auto'
            }}
          >
            <Statistic
              title="Followers"
              value={metrics.followers}
              prefix={<UserOutlined />}
              valueStyle={{ fontSize: typeof window !== 'undefined' && window.innerWidth < 640 ? 18 : 24 }}
            />
            <div style={{ marginTop: 8 }}>
              <small>Monthly Growth: {metrics.monthlyGrowth.followers.toFixed(1)}%</small>
            </div>
          </Card>
        </Col>
        <Col xs={12} sm={12} md={6}>
          <Card 
            size="small"
            style={{ 
              height: '100%',
              minHeight: typeof window !== 'undefined' && window.innerWidth < 640 ? '120px' : 'auto'
            }}
          >
            <Statistic
              title="Completed Projects"
              value={metrics.completedProjects}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ fontSize: typeof window !== 'undefined' && window.innerWidth < 640 ? 18 : 24 }}
            />
            <div style={{ marginTop: 8 }}>
              <small>Monthly Growth: {metrics.monthlyGrowth.projects.toFixed(1)}%</small>
            </div>
          </Card>
        </Col>
        <Col xs={12} sm={12} md={6}>
          <Card 
            size="small"
            style={{ 
              height: '100%',
              minHeight: typeof window !== 'undefined' && window.innerWidth < 640 ? '120px' : 'auto'
            }}
          >
            <Statistic
              title="Total Earnings"
              value={metrics.totalEarnings}
              prefix={<span style={{ fontSize: typeof window !== 'undefined' && window.innerWidth < 640 ? '18px' : '24px', fontWeight: 'bold' }}>₹</span>}
              precision={2}
              valueStyle={{ fontSize: typeof window !== 'undefined' && window.innerWidth < 640 ? 18 : 24 }}
            />
            <div style={{ marginTop: 8 }}>
              <small>Monthly Growth: {metrics.monthlyGrowth.earnings.toFixed(1)}%</small>
            </div>
          </Card>
        </Col>
        <Col xs={12} sm={12} md={6}>
          <Card 
            size="small"
            style={{ 
              height: '100%',
              minHeight: typeof window !== 'undefined' && window.innerWidth < 640 ? '120px' : 'auto'
            }}
          >
            <Statistic
              title="Response Rate"
              value={metrics.responseRate}
              suffix="%"
              prefix={<ClockCircleOutlined />}
              valueStyle={{ fontSize: typeof window !== 'undefined' && window.innerWidth < 640 ? 18 : 24 }}
            />
            <div style={{ marginTop: 8, minHeight: '20px' }}>
              <small style={{ opacity: 0 }}>Placeholder</small>
            </div>
          </Card>
        </Col>

        {/* Progress Metrics */}
        <Col xs={24} sm={12}>
          <Card title="Profile Completeness">
            <Progress
              percent={metrics.profileCompleteness}
              status="active"
              strokeColor={{
                '0%': '#108ee9',
                '100%': '#87d068',
              }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12}>
          <Card title="Tier Progress">
            <Progress
              percent={metrics.tierProgress}
              status="active"
              strokeColor={{
                '0%': '#108ee9',
                '100%': '#87d068',
              }}
            />
            <div style={{ marginTop: 8 }}>
              <small>Current Tier: {metrics.influencerTier}</small>
            </div>
          </Card>
        </Col>

        {/* Additional Stats (responsive layout: desktop full width, mobile 2x2) */}
        <Col xs={12} sm={12} md={6} lg={6}>
          <Card 
            size="small"
            style={{ 
              height: '100%',
              minHeight: typeof window !== 'undefined' && window.innerWidth < 640 ? '100px' : 'auto'
            }}
          >
            <Statistic
              title="Dashboard Impressions"
              value={metrics.dashboardImpressions}
              prefix={<EyeOutlined />}
              valueStyle={{ fontSize: typeof window !== 'undefined' && window.innerWidth < 640 ? 18 : 24 }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={12} md={6} lg={6}>
          <Card 
            size="small"
            style={{ 
              height: '100%',
              minHeight: typeof window !== 'undefined' && window.innerWidth < 640 ? '100px' : 'auto'
            }}
          >
            <Statistic
              title="Profile Views"
              value={metrics.profileViews}
              valueStyle={{ fontSize: typeof window !== 'undefined' && window.innerWidth < 640 ? 18 : 24 }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={12} md={6} lg={6}>
          <Card 
            size="small"
            style={{ 
              height: '100%',
              minHeight: typeof window !== 'undefined' && window.innerWidth < 640 ? '100px' : 'auto'
            }}
          >
            <Statistic
              title="Repeat Client Rate"
              value={metrics.repeatClientRate}
              suffix="%"
              valueStyle={{ fontSize: typeof window !== 'undefined' && window.innerWidth < 640 ? 18 : 24 }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={12} md={6} lg={6}>
          <Card 
            size="small"
            style={{ 
              height: '100%',
              minHeight: typeof window !== 'undefined' && window.innerWidth < 640 ? '100px' : 'auto'
            }}
          >
            <Statistic
              title="Average Response Time"
              value={metrics.averageResponseTime}
              suffix="hrs"
              valueStyle={{ fontSize: typeof window !== 'undefined' && window.innerWidth < 640 ? 18 : 24 }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardMetrics;