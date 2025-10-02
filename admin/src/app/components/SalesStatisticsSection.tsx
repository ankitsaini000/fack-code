import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import React, { useState, useEffect } from 'react';

const SALES_TABS = [
  { key: 'revenue', label: 'Revenue' },
  { key: 'orders', label: 'Orders' },
  { key: 'conversions', label: 'Conversions' },
] as const;

type SalesTabKey = typeof SALES_TABS[number]['key'];

const BACKEND_URL = 'http://localhost:5001';

// API Endpoints for sales data - using existing collections
const SALES_ENDPOINTS = {
  payments: `${BACKEND_URL}/api/payments/history`,
  orders: `${BACKEND_URL}/api/orders`,
  allPayments: `${BACKEND_URL}/api/payments/history`,
  allOrders: `${BACKEND_URL}/api/orders`
};

export default function SalesStatisticsSection() {
  const [selectedTab, setSelectedTab] = useState<SalesTabKey>('revenue');
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState([]);
  const [error, setError] = useState<string | null>(null);
  
  // Sales metrics
  const [totalRevenue, setTotalRevenue] = useState<number | null>(null);
  const [monthlyRevenue, setMonthlyRevenue] = useState<number | null>(null);
  const [totalOrders, setTotalOrders] = useState<number | null>(null);
  const [monthlyOrders, setMonthlyOrders] = useState<number | null>(null);
  const [conversionRate, setConversionRate] = useState<number | null>(null);
  const [averageOrderValue, setAverageOrderValue] = useState<number | null>(null);
  
  // Growth metrics
  const [revenueGrowth, setRevenueGrowth] = useState<number | null>(null);
  const [ordersGrowth, setOrdersGrowth] = useState<number | null>(null);
  const [conversionGrowth, setConversionGrowth] = useState<number | null>(null);
  
  // Additional data
  const [orderStatusData, setOrderStatusData] = useState([]);
  const [paymentMethodsData, setPaymentMethodsData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);

  useEffect(() => {
    async function fetchSalesData() {
      setLoading(true);
      setError(null);
      
      try {
        // Fetch payments and orders data
        console.log('Fetching from endpoints:', SALES_ENDPOINTS.allPayments, SALES_ENDPOINTS.allOrders);
        
        const [paymentsRes, ordersRes] = await Promise.all([
          fetch(SALES_ENDPOINTS.allPayments, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
          }),
          fetch(SALES_ENDPOINTS.allOrders, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
          })
        ]);

        console.log('API Response Status:', {
          payments: paymentsRes.status,
          orders: ordersRes.status
        });

        if (!paymentsRes.ok) {
          const errorText = await paymentsRes.text();
          console.error('Payments API Error:', errorText);
          throw new Error(`Payments API failed: ${paymentsRes.status} - ${errorText}`);
        }

        if (!ordersRes.ok) {
          const errorText = await ordersRes.text();
          console.error('Orders API Error:', errorText);
          throw new Error(`Orders API failed: ${ordersRes.status} - ${errorText}`);
        }

        const paymentsData = await paymentsRes.json();
        const ordersData = await ordersRes.json();

        console.log('=== SALES DATA DEBUGGING ===');
        console.log('Raw API Data:', {
          paymentsData,
          ordersData
        });

        // Process payments data
        const payments = paymentsData.data || paymentsData || [];
        const orders = ordersData.data || ordersData || [];

        console.log('=== PROCESSED DATA ===');
        console.log('Payments Count:', payments.length);
        console.log('Orders Count:', orders.length);
        console.log('Sample Payment (first):', payments[0]);
        console.log('Sample Order (first):', orders[0]);
        
        if (payments.length > 0) {
          console.log('=== PAYMENT FIELDS ANALYSIS ===');
          console.log('Payment object keys:', Object.keys(payments[0]));
          console.log('All payment objects:', payments.slice(0, 3));
        }
        
        if (orders.length > 0) {
          console.log('=== ORDER FIELDS ANALYSIS ===');
          console.log('Order object keys:', Object.keys(orders[0]));
          console.log('All order objects:', orders.slice(0, 3));
        }

        // Calculate total revenue from payments
        console.log('=== REVENUE CALCULATION FROM PAYMENTS ===');
        let totalRev = payments.reduce((sum: number, payment: any, index: number) => {
          // Try multiple possible field names for amount
          const amount = parseFloat(
            payment.amount || 
            payment.totalAmount || 
            payment.value || 
            payment.price ||
            payment.totalPrice ||
            payment.orderAmount ||
            payment.paymentAmount ||
            payment.amountPaid ||
            0
          );
          
          console.log(`Payment ${index + 1}:`, {
            payment,
            amount,
            isNaN: isNaN(amount),
            runningTotal: sum + (isNaN(amount) ? 0 : amount)
          });
          
          return sum + (isNaN(amount) ? 0 : amount);
        }, 0);
        
        console.log('Total Revenue from Payments:', totalRev);
        
        // If no revenue from payments, try to get from orders
        if (totalRev === 0 && orders.length > 0) {
          console.log('=== FALLBACK: REVENUE FROM ORDERS ===');
          console.log('No revenue from payments, trying orders...');
          totalRev = orders.reduce((sum: number, order: any, index: number) => {
            const amount = parseFloat(
              order.totalAmount ||
              order.amount ||
              order.price ||
              order.totalPrice ||
              order.packagePrice ||
              order.orderValue ||
              0
            );
            
            console.log(`Order ${index + 1}:`, {
              order,
              amount,
              isNaN: isNaN(amount),
              runningTotal: sum + (isNaN(amount) ? 0 : amount)
            });
            
            return sum + (isNaN(amount) ? 0 : amount);
          }, 0);
          console.log('Total Revenue from Orders:', totalRev);
        }
        
        console.log('=== FINAL REVENUE SUMMARY ===');
        console.log('Payments Count:', payments.length);
        console.log('Orders Count:', orders.length);
        console.log('Final Total Revenue:', totalRev);
        console.log('Revenue Source:', totalRev > 0 ? 'Found revenue data' : 'No revenue data found');
        console.log('Sample Payments (first 3):', payments.slice(0, 3));
        console.log('Sample Orders (first 3):', orders.slice(0, 3));
        console.log('=== END REVENUE DEBUGGING ===');
        
        setTotalRevenue(totalRev);

        // Calculate total orders
        const totalOrd = orders.length;
        setTotalOrders(totalOrd);

        // Calculate conversion rate (assuming conversions are successful orders)
        const successfulOrders = orders.filter((order: any) => 
          order.status === 'completed' || order.status === 'delivered' || order.status === 'success'
        ).length;
        const conversionRate = totalOrd > 0 ? (successfulOrders / totalOrd) * 100 : 0;
        setConversionRate(conversionRate);

        // Calculate average order value
        let avgOrderValue = 0;
        if (totalOrd > 0) {
          if (totalRev > 0) {
            avgOrderValue = totalRev / totalOrd;
          } else {
            // If no revenue from payments, calculate from orders
            const orderRevenue = orders.reduce((sum: number, order: any) => {
              const amount = parseFloat(
                order.totalAmount ||
                order.amount ||
                order.price ||
                order.totalPrice ||
                order.packagePrice ||
                order.orderValue ||
                0
              );
              return sum + (isNaN(amount) ? 0 : amount);
            }, 0);
            avgOrderValue = orderRevenue / totalOrd;
          }
        }
        setAverageOrderValue(avgOrderValue);

        // Process monthly data
        console.log('=== MONTHLY DATA PROCESSING ===');
        const monthlyData = processMonthlyData(payments, orders);
        console.log('Monthly Data Result:', monthlyData);
        setMonthlyData(monthlyData);

        // Set current month values
        if (monthlyData.length > 0) {
          const currentMonth = monthlyData[monthlyData.length - 1];
          setMonthlyRevenue(currentMonth.revenue);
          setMonthlyOrders(currentMonth.orders);
        }

        // Calculate growth metrics
        if (monthlyData.length >= 2) {
          const current = monthlyData[monthlyData.length - 1];
          const previous = monthlyData[monthlyData.length - 2];
          
          const revenueGrowth = previous.revenue > 0 ? 
            ((current.revenue - previous.revenue) / previous.revenue) * 100 : 0;
          const ordersGrowth = previous.orders > 0 ? 
            ((current.orders - previous.orders) / previous.orders) * 100 : 0;
          const conversionGrowth = previous.conversions > 0 ? 
            ((current.conversions - previous.conversions) / previous.conversions) * 100 : 0;
          
          setRevenueGrowth(revenueGrowth);
          setOrdersGrowth(ordersGrowth);
          setConversionGrowth(conversionGrowth);
        }

        // Process order status data with detailed breakdown
        console.log('=== ORDER STATUS ANALYSIS ===');
        const orderStatusCounts = orders.reduce((acc: any, order: any) => {
          const status = order.status || 'pending';
          acc[status] = (acc[status] || 0) + 1;
          return acc;
        }, {});

        console.log('Order Status Counts:', orderStatusCounts);

        // Create detailed status breakdown
        const orderStatusData = Object.entries(orderStatusCounts).map(([status, count]: [string, any]) => {
          const percentage = Math.round((count / totalOrd) * 100);
          const displayName = getStatusDisplayName(status);
          
          console.log(`Status: ${status} -> Count: ${count} -> Percentage: ${percentage}%`);
          
          return {
            name: displayName,
            value: percentage,
            count: count,
            color: getStatusColor(status)
          };
        });

        console.log('Final Order Status Data:', orderStatusData);
        setOrderStatusData(orderStatusData);

        // Process payment methods data
        const paymentMethodCounts = payments.reduce((acc: any, payment: any) => {
          const method = payment.paymentMethod || payment.method || 'unknown';
          acc[method] = (acc[method] || 0) + 1;
          return acc;
        }, {});

        const paymentMethodsData = Object.entries(paymentMethodCounts).map(([method, count]: [string, any]) => ({
          name: method.charAt(0).toUpperCase() + method.slice(1),
          value: Math.round((count / payments.length) * 100),
          color: getPaymentMethodColor(method)
        }));
        setPaymentMethodsData(paymentMethodsData);

        // Set initial chart data
        updateChartData(selectedTab);
        
      } catch (err) {
        console.error('Error fetching sales data:', err);
        setError('Failed to fetch sales data from collections');
        
        // Set fallback data
        setTotalRevenue(0);
        setTotalOrders(0);
        setMonthlyRevenue(0);
        setMonthlyOrders(0);
        setConversionRate(0);
        setAverageOrderValue(0);
        setRevenueGrowth(0);
        setOrdersGrowth(0);
        setConversionGrowth(0);
        setOrderStatusData([]);
        setPaymentMethodsData([]);
        setMonthlyData([]);
      } finally {
        setLoading(false);
      }
    }
    
    fetchSalesData();
  }, []);

  // Helper function to process monthly data
  const processMonthlyData = (payments: any[], orders: any[]) => {
    console.log('=== PROCESSING MONTHLY DATA ===');
    console.log('Input - Payments:', payments.length, 'Orders:', orders.length);
    
    const monthlyMap = new Map();
    
    // Process payments by month
    console.log('Processing payments for monthly revenue...');
    payments.forEach((payment, index) => {
      const date = new Date(payment.createdAt || payment.date || payment.timestamp);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthName = date.toLocaleDateString('en-US', { month: 'short' });
      
      if (!monthlyMap.has(monthKey)) {
        monthlyMap.set(monthKey, {
          month: monthName,
          revenue: 0,
          orders: 0,
          conversions: 0
        });
      }
      
      const amount = parseFloat(
        payment.amount || 
        payment.totalAmount || 
        payment.value || 
        payment.price ||
        payment.totalPrice ||
        payment.orderAmount ||
        payment.paymentAmount ||
        payment.amountPaid ||
        0
      );
      
      console.log(`Payment ${index + 1} for ${monthName}:`, {
        payment,
        amount,
        monthKey,
        currentRevenue: monthlyMap.get(monthKey).revenue,
        newRevenue: monthlyMap.get(monthKey).revenue + (isNaN(amount) ? 0 : amount)
      });
      
      monthlyMap.get(monthKey).revenue += isNaN(amount) ? 0 : amount;
    });
    
    // If no revenue from payments, try to get from orders
    if (payments.length === 0 || monthlyMap.size === 0) {
      console.log('No payment data, using orders for revenue...');
      orders.forEach(order => {
        const date = new Date(order.createdAt || order.date || order.timestamp);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        const monthName = date.toLocaleDateString('en-US', { month: 'short' });
        
        if (!monthlyMap.has(monthKey)) {
          monthlyMap.set(monthKey, {
            month: monthName,
            revenue: 0,
            orders: 0,
            conversions: 0
          });
        }
        
        const amount = parseFloat(
          order.totalAmount ||
          order.amount ||
          order.price ||
          order.totalPrice ||
          order.packagePrice ||
          order.orderValue ||
          0
        );
        monthlyMap.get(monthKey).revenue += isNaN(amount) ? 0 : amount;
      });
    }
    
    // Process orders by month
    orders.forEach(order => {
      const date = new Date(order.createdAt || order.date || order.timestamp);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthName = date.toLocaleDateString('en-US', { month: 'short' });
      
      if (!monthlyMap.has(monthKey)) {
        monthlyMap.set(monthKey, {
          month: monthName,
          revenue: 0,
          orders: 0,
          conversions: 0
        });
      }
      
      monthlyMap.get(monthKey).orders += 1;
      
      // Count conversions (successful orders)
      if (order.status === 'completed' || order.status === 'delivered' || order.status === 'success') {
        monthlyMap.get(monthKey).conversions += 1;
      }
    });
    
    const result = Array.from(monthlyMap.values()).sort((a, b) => {
      const dateA = new Date(a.month + ' 1');
      const dateB = new Date(b.month + ' 1');
      return dateA.getTime() - dateB.getTime();
    });
    
    console.log('=== MONTHLY DATA RESULT ===');
    console.log('Monthly Map Size:', monthlyMap.size);
    console.log('Final Monthly Data:', result);
    console.log('Total Monthly Revenue:', result.reduce((sum, month) => sum + month.revenue, 0));
    
    return result;
  };

  // Helper function to get status display name
  const getStatusDisplayName = (status: string) => {
    const displayNames: { [key: string]: string } = {
      completed: 'Completed',
      delivered: 'Delivered',
      success: 'Success',
      pending: 'Pending',
      'in-progress': 'In Progress',
      'in_process': 'In Process',
      processing: 'Processing',
      'work-in-progress': 'Work in Progress',
      'work_in_progress': 'Work in Progress',
      cancelled: 'Cancelled',
      failed: 'Failed',
      refunded: 'Refunded',
      'on-hold': 'On Hold',
      'on_hold': 'On Hold',
      'under-review': 'Under Review',
      'under_review': 'Under Review'
    };
    return displayNames[status.toLowerCase()] || status.charAt(0).toUpperCase() + status.slice(1);
  };

  // Helper function to get status color
  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      completed: '#10b981',
      delivered: '#10b981',
      success: '#10b981',
      pending: '#f59e0b',
      'in-progress': '#3b82f6',
      'in_process': '#3b82f6',
      processing: '#3b82f6',
      'work-in-progress': '#3b82f6',
      'work_in_progress': '#3b82f6',
      cancelled: '#ef4444',
      failed: '#ef4444',
      refunded: '#6b7280',
      'on-hold': '#8b5cf6',
      'on_hold': '#8b5cf6',
      'under-review': '#f59e0b',
      'under_review': '#f59e0b'
    };
    return colors[status.toLowerCase()] || '#6b7280';
  };

  // Helper function to get payment method color
  const getPaymentMethodColor = (method: string) => {
    const colors: { [key: string]: string } = {
      razorpay: '#2563eb',
      upi: '#7c3aed',
      card: '#059669',
      wallet: '#dc2626',
      netbanking: '#f59e0b',
      cash: '#6b7280'
    };
    return colors[method.toLowerCase()] || '#6b7280';
  };

  const updateChartData = (tab: SalesTabKey) => {
    if (monthlyData.length === 0) return;
    
    switch (tab) {
      case 'revenue':
        setChartData(monthlyData.map(item => ({ month: item.month, value: item.revenue })));
        break;
      case 'orders':
        setChartData(monthlyData.map(item => ({ month: item.month, value: item.orders })));
        break;
      case 'conversions':
        setChartData(monthlyData.map(item => ({ month: item.month, value: item.conversions })));
        break;
    }
  };

  useEffect(() => {
    updateChartData(selectedTab);
  }, [selectedTab, monthlyData]);

  const getTabIcon = (tab: SalesTabKey) => {
    switch (tab) {
      case 'revenue': return '💰';
      case 'orders': return '📦';
      case 'conversions': return '🎯';
      default: return '📊';
    }
  };

  const getTabColor = (tab: SalesTabKey) => {
    switch (tab) {
      case 'revenue': return '#10b981';
      case 'orders': return '#3b82f6';
      case 'conversions': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  return (
    <div className="mobile-card mobile-compact sales-analytics-mobile" style={{
      background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
      borderRadius: 20,
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)',
      padding: 32,
      marginBottom: 32,
      width: '100%',
      maxWidth: '100%',
      border: '1px solid #e2e8f0'
    }}>
      {/* Header Section */}
      <div className="sales-header mobile-flex-col" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 32,
        flexWrap: 'wrap',
        gap: 16
      }}>
        <div>
          <h3 className="sales-title mobile-text-lg" style={{ 
            fontSize: 24, 
            fontWeight: 800, 
            color: '#1e293b', 
            margin: 0, 
            marginBottom: 8 
          }}>
            Sales Analytics
          </h3>
          <p className="sales-subtitle mobile-text-sm" style={{ 
            fontSize: 14, 
            color: '#64748b', 
            margin: 0 
          }}>
            Track revenue, orders, and conversion metrics
          </p>
        </div>
        
        <div className="sales-tabs mobile-flex-wrap" style={{ display: 'flex', gap: 8 }}>
          {SALES_TABS.map(tab => (
            <button
              key={tab.key}
              className="sales-tab mobile-btn mobile-btn-sm"
              style={{
                background: selectedTab === tab.key 
                  ? `linear-gradient(135deg, ${getTabColor(tab.key)} 0%, ${getTabColor(tab.key)}dd 100%)` 
                  : '#f8fafc',
                border: selectedTab === tab.key ? 'none' : '1px solid #e2e8f0',
                borderRadius: 12,
                padding: '12px 24px',
                fontWeight: 600,
                color: selectedTab === tab.key ? '#fff' : '#64748b',
                fontSize: 14,
                cursor: 'pointer',
                boxShadow: selectedTab === tab.key 
                  ? `0 4px 12px ${getTabColor(tab.key)}33` 
                  : '0 2px 4px rgba(0, 0, 0, 0.05)',
                outline: 'none',
                transition: 'all 0.2s ease',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                display: 'flex',
                alignItems: 'center',
                gap: 8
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
              <span>{getTabIcon(tab.key)}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics Section */}
      {!loading && !error && (
        <div className="sales-metrics mobile-grid-1" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 20,
          marginBottom: 32,
          padding: '24px',
          background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
          borderRadius: 16,
          border: '1px solid #e2e8f0'
        }}>
          {/* Total Revenue */}
          <div className="sales-metric-card mobile-card mobile-compact" style={{
            textAlign: 'center',
            padding: '24px',
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            borderRadius: 16,
            color: '#fff',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
          }}>
            <div className="sales-metric-icon" style={{ fontSize: 32, marginBottom: 12 }}>💰</div>
            <div className="sales-metric-label mobile-text-sm" style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, opacity: 0.9 }}>
              Total Revenue
            </div>
            <div className="sales-metric-value mobile-text-xl" style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>
              ₹{totalRevenue?.toLocaleString() || '0'}
            </div>
            <div className="sales-metric-subtitle mobile-text-xs" style={{ fontSize: 12, opacity: 0.8 }}>
              All Time
            </div>
          </div>

          {/* Monthly Revenue */}
          <div className="sales-metric-card mobile-card mobile-compact" style={{
            textAlign: 'center',
            padding: '24px',
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            borderRadius: 16,
            color: '#fff',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
          }}>
            <div className="sales-metric-icon" style={{ fontSize: 32, marginBottom: 12 }}>📈</div>
            <div className="sales-metric-label mobile-text-sm" style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, opacity: 0.9 }}>
              This Month
            </div>
            <div className="sales-metric-value mobile-text-xl" style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>
              ₹{monthlyRevenue?.toLocaleString() || '0'}
            </div>
            <div className="sales-metric-subtitle mobile-text-xs" style={{ fontSize: 12, opacity: 0.8 }}>
              {revenueGrowth !== null ? 
                `${revenueGrowth >= 0 ? '+' : ''}${revenueGrowth.toFixed(1)}% vs last month` : 
                'Growth data loading...'
              }
            </div>
          </div>

          {/* Total Orders */}
          <div className="sales-metric-card mobile-card mobile-compact" style={{
            textAlign: 'center',
            padding: '24px',
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            borderRadius: 16,
            color: '#fff',
            boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
          }}>
            <div className="sales-metric-icon" style={{ fontSize: 32, marginBottom: 12 }}>📦</div>
            <div className="sales-metric-label mobile-text-sm" style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, opacity: 0.9 }}>
              Total Orders
            </div>
            <div className="sales-metric-value mobile-text-xl" style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>
              {totalOrders?.toLocaleString() || '0'}
            </div>
            <div className="sales-metric-subtitle mobile-text-xs" style={{ fontSize: 12, opacity: 0.8 }}>
              {ordersGrowth !== null ? 
                `${ordersGrowth >= 0 ? '+' : ''}${ordersGrowth.toFixed(1)}% vs last month` : 
                'Growth data loading...'
              }
            </div>
          </div>

          {/* Conversion Rate */}
          <div className="sales-metric-card mobile-card mobile-compact" style={{
            textAlign: 'center',
            padding: '24px',
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            borderRadius: 16,
            color: '#fff',
            boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)'
          }}>
            <div className="sales-metric-icon" style={{ fontSize: 32, marginBottom: 12 }}>🎯</div>
            <div className="sales-metric-label mobile-text-sm" style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, opacity: 0.9 }}>
              Conversion Rate
            </div>
            <div className="sales-metric-value mobile-text-xl" style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>
              {conversionRate?.toFixed(1) || '0'}%
            </div>
            <div className="sales-metric-subtitle mobile-text-xs" style={{ fontSize: 12, opacity: 0.8 }}>
              {conversionGrowth !== null ? 
                `${conversionGrowth >= 0 ? '+' : ''}${conversionGrowth.toFixed(1)}% vs last month` : 
                'Growth data loading...'
              }
            </div>
          </div>

          {/* Average Order Value */}
          <div className="sales-metric-card mobile-card mobile-compact" style={{
            textAlign: 'center',
            padding: '24px',
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            borderRadius: 16,
            color: '#fff',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
          }}>
            <div className="sales-metric-icon" style={{ fontSize: 32, marginBottom: 12 }}>💳</div>
            <div className="sales-metric-label mobile-text-sm" style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, opacity: 0.9 }}>
              Avg Order Value
            </div>
            <div className="sales-metric-value mobile-text-xl" style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>
              ₹{averageOrderValue?.toLocaleString() || '0'}
            </div>
            <div className="sales-metric-subtitle mobile-text-xs" style={{ fontSize: 12, opacity: 0.8 }}>
              Per Transaction
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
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
            borderTop: '3px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            marginBottom: 16
          }}></div>
          <div>Loading sales data...</div>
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
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: 24,
          marginBottom: 24
        }}>
          {/* Main Chart */}
          <div className="mobile-card mobile-compact" style={{
            background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
            borderRadius: 16,
            padding: 24,
            border: '1px solid #e2e8f0'
          }}>
            <h4 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: '#1e293b' }}>
              {selectedTab === 'revenue' ? 'Revenue Trend' : 
               selectedTab === 'orders' ? 'Orders Trend' : 'Conversions Trend'}
            </h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  formatter={(value) => [selectedTab === 'revenue' ? `₹${value.toLocaleString()}` : value.toLocaleString(), selectedTab]}
                  contentStyle={{ 
                    background: '#fff', 
                    border: '1px solid #e2e8f0', 
                    borderRadius: 8,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar 
                  dataKey="value" 
                  fill={getTabColor(selectedTab)}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Side Charts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Order Status Pie Chart */}
            <div className="mobile-card mobile-compact" style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
              borderRadius: 16,
              padding: 20,
              border: '1px solid #e2e8f0'
            }}>
              <h5 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#1e293b' }}>
                Order Status
              </h5>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie
                    data={orderStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {orderStatusData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color || `#${Math.floor(Math.random()*16777215).toString(16)}`} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value, name, props) => [
                    `${value}% (${props.payload.count} orders)`, 
                    props.payload.name
                  ]} />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Detailed Status Breakdown */}
              <div style={{ marginTop: 16 }}>
                <h6 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: '#374151' }}>
                  Status Breakdown
                </h6>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {orderStatusData.map((status: any, index: number) => (
                    <div key={index} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '8px 12px',
                      background: `${status.color}15`,
                      borderRadius: 8,
                      border: `1px solid ${status.color}30`
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          background: status.color
                        }}></div>
                        <span style={{ fontSize: 12, fontWeight: 500, color: '#374151' }}>
                          {status.name}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: '#1e293b' }}>
                          {status.count}
                        </span>
                        <span style={{ fontSize: 11, color: '#6b7280' }}>
                          ({status.value}%)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Payment Methods Pie Chart */}
            <div className="mobile-card mobile-compact" style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
              borderRadius: 16,
              padding: 20,
              border: '1px solid #e2e8f0'
            }}>
              <h5 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#1e293b' }}>
                Payment Methods
              </h5>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie
                    data={paymentMethodsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {paymentMethodsData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color || `#${Math.floor(Math.random()*16777215).toString(16)}`} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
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
