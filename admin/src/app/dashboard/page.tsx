"use client"; 
import DashboardLayout from "../../components/DashboardLayout";
import DashboardHeader from "../../components/DashboardHeader";
import DashboardCard from "../../components/DashboardCard";
import DashboardGrid from "../../components/DashboardGrid";
import { 
  FaUsers, FaQuestionCircle, FaClock, FaDollarSign, FaChartLine, 
  FaShoppingCart, FaEnvelope, FaBell, FaCog, FaArrowUp, FaArrowDown,
  FaEye, FaEdit, FaTrash, FaPlus, FaDownload, FaFilter
} from "react-icons/fa";
import { useEffect, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import AudienceGrowthSection from "../components/AudienceGrowthSection";
import SalesStatisticsSection from "../components/SalesStatisticsSection";
import LatestRegistrationsSection from "../components/LatestRegistrationsSection";
import TopPerformanceSection from "../components/TopPerformanceSection";

const CARD_HEIGHT = 100;
const CARD_PADDING = 20;

const audienceGrowthData = [
  { month: 'Jan', value: 2000, users: 1500, revenue: 120000 },
  { month: 'Feb', value: 12000, users: 8500, revenue: 180000 },
  { month: 'Mar', value: 42400, users: 32000, revenue: 250000 },
  { month: 'Apr', value: 35000, users: 28000, revenue: 220000 },
  { month: 'May', value: 41000, users: 35000, revenue: 280000 },
  { month: 'Jun', value: 37000, users: 30000, revenue: 240000 },
  { month: 'Jul', value: 52000, users: 42000, revenue: 350000 },
  { month: 'Aug', value: 80000, users: 65000, revenue: 450000 },
];

const revenueData = [
  { name: 'Jan', revenue: 120000, orders: 45 },
  { name: 'Feb', revenue: 180000, orders: 62 },
  { name: 'Mar', revenue: 250000, orders: 78 },
  { name: 'Apr', revenue: 220000, orders: 71 },
  { name: 'May', revenue: 280000, orders: 89 },
  { name: 'Jun', revenue: 240000, orders: 76 },
  { name: 'Jul', revenue: 350000, orders: 95 },
  { name: 'Aug', revenue: 450000, orders: 120 },
];

const userActivityData = [
  { name: 'Mon', active: 2400, new: 1200 },
  { name: 'Tue', active: 1398, new: 800 },
  { name: 'Wed', active: 9800, new: 1500 },
  { name: 'Thu', active: 3908, new: 2000 },
  { name: 'Fri', active: 4800, new: 1800 },
  { name: 'Sat', active: 3800, new: 1600 },
  { name: 'Sun', active: 4300, new: 1400 },
];

const pieData = [
  { name: 'Active Users', value: 65, color: '#2563eb' },
  { name: 'New Users', value: 25, color: '#10b981' },
  { name: 'Inactive Users', value: 10, color: '#f59e0b' },
];

const recentActivities = [
  { id: 1, type: 'user', message: 'New user registered', time: '2 minutes ago', icon: FaUsers, color: '#10b981' },
  { id: 2, type: 'order', message: 'New order received', time: '5 minutes ago', icon: FaShoppingCart, color: '#2563eb' },
  { id: 3, type: 'brand', message: 'Brand profile updated', time: '10 minutes ago', icon: FaEdit, color: '#f59e0b' },
  { id: 4, type: 'payment', message: 'Payment processed', time: '15 minutes ago', icon: FaDollarSign, color: '#10b981' },
  { id: 5, type: 'message', message: 'New message received', time: '20 minutes ago', icon: FaEnvelope, color: '#8b5cf6' },
];

export default function DashboardPage() {
  const [creatorCount, setCreatorCount] = useState<number | null>(null);
  const [brandsCount, setBrandsCount] = useState<number | null>(null);
  const [activeUsersCount, setActiveUsersCount] = useState<number | null>(null);
  const [totalRevenue, setTotalRevenue] = useState<number | null>(null);
  const [allTimeRevenue, setAllTimeRevenue] = useState<number | null>(null);
  const [monthlyRevenue, setMonthlyRevenue] = useState<number | null>(null);
  const [totalOrders, setTotalOrders] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Growth metrics
  const [userGrowth, setUserGrowth] = useState<number | null>(null);
  const [creatorGrowth, setCreatorGrowth] = useState<number | null>(null);
  const [brandGrowth, setBrandGrowth] = useState<number | null>(null);
  const [revenueGrowth, setRevenueGrowth] = useState<number | null>(null);
  
  // Previous month data for comparison
  const [previousMonthUsers, setPreviousMonthUsers] = useState<number | null>(null);
  const [previousMonthCreators, setPreviousMonthCreators] = useState<number | null>(null);
  const [previousMonthBrands, setPreviousMonthBrands] = useState<number | null>(null);
  const [previousMonthRevenue, setPreviousMonthRevenue] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch current month data
        const [creatorsRes, brandsRes, usersRes] = await Promise.all([
          fetch("http://localhost:5001/api/creators"),
          fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://rwew.onrender.com/api'}/brand-profiles/all`),
          fetch("http://localhost:5001/api/users/active/count", {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          })
        ]);

        // Process creators data
        const creatorsData = await creatorsRes.json();
        if (typeof creatorsData === 'object' && creatorsData !== null && typeof creatorsData.count === 'number') {
          setCreatorCount(creatorsData.count);
        }

        // Process brands data
        const brandsData = await brandsRes.json();
        if (Array.isArray(brandsData)) {
          setBrandsCount(brandsData.length);
        } else if (Array.isArray(brandsData.data)) {
          setBrandsCount(brandsData.data.length);
        } else if (typeof brandsData.count === 'number') {
          setBrandsCount(brandsData.count);
        }

        // Process users data
        const usersData = await usersRes.json();
        if (typeof usersData.count === 'number') {
          setActiveUsersCount(usersData.count);
        }

        // Fetch previous month data for comparison
        const currentDate = new Date();
        const previousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
        const previousMonthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        
        // Fetch previous month creators
        try {
          const prevCreatorsRes = await fetch(`http://localhost:5001/api/creators?date=${previousMonth.toISOString()}`);
          const prevCreatorsData = await prevCreatorsRes.json();
          if (typeof prevCreatorsData === 'object' && prevCreatorsData !== null && typeof prevCreatorsData.count === 'number') {
            setPreviousMonthCreators(prevCreatorsData.count);
          }
        } catch (error) {
          console.log('Could not fetch previous month creators data');
        }

        // Fetch previous month brands
        try {
          const prevBrandsRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://rwew.onrender.com/api'}/brand-profiles/all?date=${previousMonth.toISOString()}`);
          const prevBrandsData = await prevBrandsRes.json();
          if (Array.isArray(prevBrandsData)) {
            setPreviousMonthBrands(prevBrandsData.length);
          } else if (Array.isArray(prevBrandsData.data)) {
            setPreviousMonthBrands(prevBrandsData.data.length);
          }
        } catch (error) {
          console.log('Could not fetch previous month brands data');
        }

        // Fetch previous month users
        try {
          const prevUsersRes = await fetch(`http://localhost:5001/api/users/active/count?date=${previousMonth.toISOString()}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          });
          const prevUsersData = await prevUsersRes.json();
          if (typeof prevUsersData.count === 'number') {
            setPreviousMonthUsers(prevUsersData.count);
          }
        } catch (error) {
          console.log('Could not fetch previous month users data');
        }

        // Fetch real revenue data from backend
        console.log('=== FETCHING REVENUE DATA ===');
        try {
          const [paymentsRes, ordersRes] = await Promise.all([
            fetch("http://localhost:5001/api/payments/history", {
              headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
            }),
            fetch("http://localhost:5001/api/orders", {
              headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
            })
          ]);

          if (paymentsRes.ok && ordersRes.ok) {
            const paymentsData = await paymentsRes.json();
            const ordersData = await ordersRes.json();
            
            const payments = paymentsData.data || paymentsData || [];
            const orders = ordersData.data || ordersData || [];
            
            console.log('=== REVENUE CALCULATION ===');
            console.log('Payments count:', payments.length);
            console.log('Orders count:', orders.length);
            
            // Calculate total revenue from payments
            let totalRev = payments.reduce((sum: number, payment: any) => {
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
              return sum + (isNaN(amount) ? 0 : amount);
            }, 0);
            
            console.log('Total Revenue from Payments:', totalRev);
            
            // If no revenue from payments, try orders
            if (totalRev === 0 && orders.length > 0) {
              console.log('No revenue from payments, trying orders...');
              totalRev = orders.reduce((sum: number, order: any) => {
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
              console.log('Total Revenue from Orders:', totalRev);
            }
            
            setTotalRevenue(totalRev);
            setAllTimeRevenue(totalRev);
            
            // Calculate monthly revenue (current month)
            const currentDate = new Date();
            const currentMonth = currentDate.getMonth();
            const currentYear = currentDate.getFullYear();
            
            const monthlyPayments = payments.filter((payment: any) => {
              const paymentDate = new Date(payment.createdAt || payment.date || payment.timestamp);
              return paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
            });
            
            const monthlyOrders = orders.filter((order: any) => {
              const orderDate = new Date(order.createdAt || order.date || order.timestamp);
              return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
            });
            
            console.log('Current month payments:', monthlyPayments.length);
            console.log('Current month orders:', monthlyOrders.length);
            
            let monthlyRev = monthlyPayments.reduce((sum: number, payment: any) => {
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
              return sum + (isNaN(amount) ? 0 : amount);
            }, 0);
            
            if (monthlyRev === 0 && monthlyOrders.length > 0) {
              monthlyRev = monthlyOrders.reduce((sum: number, order: any) => {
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
            }
            
            console.log('Monthly Revenue:', monthlyRev);
            setMonthlyRevenue(monthlyRev);
            
            // Calculate previous month revenue for comparison
            const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
            const previousYear = currentMonth === 0 ? currentYear - 1 : currentYear;
            
            const prevMonthlyPayments = payments.filter((payment: any) => {
              const paymentDate = new Date(payment.createdAt || payment.date || payment.timestamp);
              return paymentDate.getMonth() === previousMonth && paymentDate.getFullYear() === previousYear;
            });
            
            const prevMonthlyOrders = orders.filter((order: any) => {
              const orderDate = new Date(order.createdAt || order.date || order.timestamp);
              return orderDate.getMonth() === previousMonth && orderDate.getFullYear() === previousYear;
            });
            
            let prevMonthlyRev = prevMonthlyPayments.reduce((sum: number, payment: any) => {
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
              return sum + (isNaN(amount) ? 0 : amount);
            }, 0);
            
            if (prevMonthlyRev === 0 && prevMonthlyOrders.length > 0) {
              prevMonthlyRev = prevMonthlyOrders.reduce((sum: number, order: any) => {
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
            }
            
            console.log('Previous Month Revenue:', prevMonthlyRev);
            setPreviousMonthRevenue(prevMonthlyRev);
            
            // Set total orders
            setTotalOrders(orders.length);
            
            console.log('=== REVENUE SUMMARY ===');
            console.log('Total Revenue:', totalRev);
            console.log('Monthly Revenue:', monthlyRev);
            console.log('Previous Month Revenue:', prevMonthlyRev);
            console.log('Total Orders:', orders.length);
            
          } else {
            console.log('Revenue APIs not available, using fallback data');
            // Fallback to mock data if APIs fail
            setTotalRevenue(450000);
            setAllTimeRevenue(2850000);
            setMonthlyRevenue(450000);
            setPreviousMonthRevenue(400000);
            setTotalOrders(120);
          }
        } catch (error) {
          console.error('Error fetching revenue data:', error);
          console.log('Using fallback revenue data');
          // Fallback to mock data on error
          setTotalRevenue(450000);
          setAllTimeRevenue(2850000);
          setMonthlyRevenue(450000);
          setPreviousMonthRevenue(400000);
          setTotalOrders(120);
        }
        
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Calculate growth metrics when data is available
  useEffect(() => {
    if (activeUsersCount !== null && previousMonthUsers !== null) {
      const growth = activeUsersCount - previousMonthUsers;
      setUserGrowth(growth);
    }

    if (creatorCount !== null && previousMonthCreators !== null) {
      const growth = creatorCount - previousMonthCreators;
      setCreatorGrowth(growth);
    }

    if (brandsCount !== null && previousMonthBrands !== null) {
      const growth = brandsCount - previousMonthBrands;
      setBrandGrowth(growth);
    }

    if (monthlyRevenue !== null && previousMonthRevenue !== null) {
      const growth = monthlyRevenue - previousMonthRevenue;
      setRevenueGrowth(growth);
    }
  }, [activeUsersCount, previousMonthUsers, creatorCount, previousMonthCreators, brandsCount, previousMonthBrands, monthlyRevenue, previousMonthRevenue]);

  if (loading) {
    return (
      <DashboardLayout>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '50vh',
          fontSize: 18,
          color: '#6b7280'
        }}>
          Loading dashboard...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <style>{`
        @media (max-width: 1200px) {
          .dashboard-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
          .charts-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .metric-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12) !important;
        }
        .chart-container {
          background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
        }
      `}</style>
      
      {/* Enhanced Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, color: '#1e293b', margin: 0, marginBottom: 8 }}>
              Dashboard Overview
            </h1>
            <p style={{ fontSize: 16, color: '#64748b', margin: 0 }}>
              Welcome back! Here's what's happening with your platform today.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: '#fff',
              border: 'none',
              borderRadius: 12,
              padding: '12px 24px',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}>
              <FaDownload size={14} />
              Export Data
            </button>
            <button style={{
              background: '#fff',
              color: '#374151',
              border: '1px solid #e5e7eb',
              borderRadius: 12,
              padding: '12px 24px',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}>
              <FaFilter size={14} />
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Metrics Grid */}
      <div className="dashboard-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: 24, 
        marginBottom: 32 
      }}>
        {/* Active Users Card */}
        <DashboardCard className="metric-card" style={{ 
          background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
          border: '1px solid #0ea5e9',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: -20, right: -20, opacity: 0.1 }}>
            <FaUsers size={80} color="#0ea5e9" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)', 
                borderRadius: 12, 
                padding: 12, 
                color: '#fff',
                boxShadow: '0 4px 12px rgba(14, 165, 233, 0.3)'
              }}>
                <FaUsers size={20} />
              </div>
              <div>
                <div style={{ fontSize: 14, color: '#64748b', fontWeight: 500 }}>Active Users</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#0c4a6e' }}>
                  {activeUsersCount !== null ? activeUsersCount.toLocaleString() : '...'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#10b981' }}>
              <FaArrowUp size={12} />
              <span style={{ fontSize: 12, fontWeight: 600 }}>+12%</span>
            </div>
          </div>
          <div style={{ fontSize: 12, color: '#64748b' }}>
            {userGrowth !== null ? 
              `${userGrowth > 0 ? '+' : ''}${userGrowth.toLocaleString()} from last month` : 
              'Loading growth data...'
            }
          </div>
        </DashboardCard>

        {/* Creators Card */}
        <DashboardCard className="metric-card" style={{ 
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
          border: '1px solid #22c55e',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: -20, right: -20, opacity: 0.1 }}>
            <FaQuestionCircle size={80} color="#22c55e" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)', 
                borderRadius: 12, 
                padding: 12, 
                color: '#fff',
                boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)'
              }}>
                <FaQuestionCircle size={20} />
              </div>
              <div>
                <div style={{ fontSize: 14, color: '#64748b', fontWeight: 500 }}>Total Creators</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#14532d' }}>
                  {creatorCount !== null ? creatorCount.toLocaleString() : '...'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#10b981' }}>
              <FaArrowUp size={12} />
              <span style={{ fontSize: 12, fontWeight: 600 }}>+8%</span>
            </div>
          </div>
          <div style={{ fontSize: 12, color: '#64748b' }}>
            {creatorGrowth !== null ? 
              `${creatorGrowth > 0 ? '+' : ''}${creatorGrowth.toLocaleString()} new creators this month` : 
              'Loading growth data...'
            }
          </div>
        </DashboardCard>

        {/* Brands Card */}
        <DashboardCard className="metric-card" style={{ 
          background: 'linear-gradient(135deg, #fefce8 0%, #fef3c7 100%)',
          border: '1px solid #eab308',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: -20, right: -20, opacity: 0.1 }}>
            <FaClock size={80} color="#eab308" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)', 
                borderRadius: 12, 
                padding: 12, 
                color: '#fff',
                boxShadow: '0 4px 12px rgba(234, 179, 8, 0.3)'
              }}>
                <FaClock size={20} />
              </div>
              <div>
                <div style={{ fontSize: 14, color: '#64748b', fontWeight: 500 }}>Brand Profiles</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#a16207' }}>
                  {brandsCount !== null ? brandsCount.toLocaleString() : '...'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#10b981' }}>
              <FaArrowUp size={12} />
              <span style={{ fontSize: 12, fontWeight: 600 }}>+15%</span>
            </div>
          </div>
          <div style={{ fontSize: 12, color: '#64748b' }}>
            {brandGrowth !== null ? 
              `${brandGrowth > 0 ? '+' : ''}${brandGrowth.toLocaleString()} new brands this month` : 
              'Loading growth data...'
            }
          </div>
        </DashboardCard>

        {/* Revenue Card */}
        <DashboardCard className="metric-card" style={{ 
          background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
          border: '1px solid #ec4899',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: -20, right: -20, opacity: 0.1 }}>
            <FaDollarSign size={80} color="#ec4899" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)', 
                borderRadius: 12, 
                padding: 12, 
                color: '#fff',
                boxShadow: '0 4px 12px rgba(236, 72, 153, 0.3)'
              }}>
                <FaDollarSign size={20} />
              </div>
              <div>
                <div style={{ fontSize: 14, color: '#64748b', fontWeight: 500 }}>Monthly Revenue</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#be185d' }}>
                  ₹{monthlyRevenue !== null ? monthlyRevenue.toLocaleString() : '...'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#10b981' }}>
              <FaArrowUp size={12} />
              <span style={{ fontSize: 12, fontWeight: 600 }}>+22%</span>
            </div>
          </div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            padding: '12px 16px',
            background: 'rgba(236, 72, 153, 0.05)',
            borderRadius: 8,
            border: '1px solid rgba(236, 72, 153, 0.1)'
          }}>
            <div>
              <div style={{ fontSize: 12, color: '#64748b', fontWeight: 500, marginBottom: 2 }}>
                All-Time Revenue
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#be185d' }}>
                ₹{allTimeRevenue !== null ? allTimeRevenue.toLocaleString() : '...'}
              </div>
            </div>
            <div style={{ 
              background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
              color: '#fff',
              padding: '6px 12px',
              borderRadius: 20,
              fontSize: 11,
              fontWeight: 600
            }}>
              Total
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Revenue Overview Section */}
      <DashboardCard style={{ 
        padding: 24, 
        marginBottom: 32,
        background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: '#1e293b', margin: 0, marginBottom: 8 }}>
            Revenue Overview
          </h3>
          <p style={{ fontSize: 14, color: '#64748b', margin: 0 }}>
            Comprehensive revenue analysis and trends
          </p>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: 20 
        }}>
          {/* Monthly Revenue */}
          <div style={{ 
            padding: 20, 
            background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
            borderRadius: 12,
            border: '1px solid #0ea5e9'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)', 
                borderRadius: 8, 
                padding: 8, 
                color: '#fff'
              }}>
                <FaDollarSign size={16} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 500 }}>This Month</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#0c4a6e' }}>
                  ₹{monthlyRevenue !== null ? monthlyRevenue.toLocaleString() : 'Loading...'}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>
              {monthlyRevenue !== null ? 
                `Current month revenue (${new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })})` : 
                'Calculating revenue...'
              }
            </div>
          </div>

          {/* All-Time Revenue */}
          <div style={{ 
            padding: 20, 
            background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
            borderRadius: 12,
            border: '1px solid #22c55e'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)', 
                borderRadius: 8, 
                padding: 8, 
                color: '#fff'
              }}>
                <FaChartLine size={16} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 500 }}>All-Time</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#14532d' }}>
                  ₹{allTimeRevenue !== null ? allTimeRevenue.toLocaleString() : '...'}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>
              Total revenue earned
            </div>
          </div>

          {/* Average Monthly */}
          <div style={{ 
            padding: 20, 
            background: 'linear-gradient(135deg, #fefce8 0%, #fef3c7 100%)',
            borderRadius: 12,
            border: '1px solid #eab308'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)', 
                borderRadius: 8, 
                padding: 8, 
                color: '#fff'
              }}>
                <FaClock size={16} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 500 }}>Avg Monthly</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#a16207' }}>
                  ₹{allTimeRevenue && monthlyRevenue ? Math.round(allTimeRevenue / 12).toLocaleString() : '...'}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>
              Average monthly revenue
            </div>
          </div>

          {/* Growth Rate */}
          <div style={{ 
            padding: 20, 
            background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
            borderRadius: 12,
            border: '1px solid #ec4899'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)', 
                borderRadius: 8, 
                padding: 8, 
                color: '#fff'
              }}>
                <FaArrowUp size={16} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 500 }}>Growth Rate</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#be185d' }}>
                  +22%
                </div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>
              Month-over-month growth
            </div>
          </div>
        </div>
      </DashboardCard>

      <AudienceGrowthSection />
      
      <SalesStatisticsSection />
      
      <LatestRegistrationsSection />
      
      <TopPerformanceSection />
    </DashboardLayout>
  );
} 