import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingCart, 
  Package, 
  Users,
  Clock,
  AlertCircle,
  CheckCircle,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart
} from 'recharts';

const Dashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [salesData, setSalesData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);

  // Simulate real-time data updates
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      // Simulate real-time sales data updates
      setSalesData(generateSalesData());
    }, 5000);

    // Initialize data
    setSalesData(generateSalesData());
    setMonthlyData(generateMonthlyData());
    setCategoryData(generateCategoryData());

    return () => clearInterval(timer);
  }, []);

  const generateSalesData = () => {
    const hours = [];
    for (let i = 8; i <= 22; i++) {
      hours.push({
        time: `${i}:00`,
        sales: Math.floor(Math.random() * 5000) + 1000,
        orders: Math.floor(Math.random() * 50) + 10
      });
    }
    return hours;
  };

  const generateMonthlyData = () => {
    const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.'];
    return months.map(month => ({
      month,
      sales: Math.floor(Math.random() * 200000) + 100000,
      purchases: Math.floor(Math.random() * 80000) + 40000,
      profit: Math.floor(Math.random() * 50000) + 20000,
      salary: Math.floor(Math.random() * 30000) + 15000
    }));
  };

  const generateCategoryData = () => [
    { name: 'อาหารจานหลัก', value: 45, color: '#FF6B6B' },
    { name: 'เครื่องดื่ม', value: 25, color: '#4ECDC4' },
    { name: 'ของหวาน', value: 20, color: '#45B7D1' },
    { name: 'อื่นๆ', value: 10, color: '#96CEB4' }
  ];

  const todayStats = [
    {
      title: 'ยอดขายวันนี้',
      value: '₿12,450',
      change: '+8.2%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'รายการซื้อเข้าวันนี้',
      value: '₿3,200',
      change: '+5.1%',
      changeType: 'increase',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'กำไรวันนี้',
      value: '₿9,250',
      change: '+12.3%',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'จำนวนออเดอร์',
      value: '156',
      change: '-2.1%',
      changeType: 'decrease',
      icon: ShoppingCart,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const employeeStats = [
    {
      title: 'พนักงานที่ทำงาน',
      value: '8/12',
      status: 'working',
      icon: Users,
      color: 'text-green-600'
    },
    {
      title: 'พนักงานลาวันนี้',
      value: '4',
      status: 'leave',
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      title: 'เข้างานสาย',
      value: '1',
      status: 'late',
      icon: AlertCircle,
      color: 'text-red-600'
    },
    {
      title: 'เข้างานตรงเวลา',
      value: '7',
      status: 'ontime',
      icon: CheckCircle,
      color: 'text-green-600'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600">แดชบอร์ดแสดงข้อมูลแบบ Real-time</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-green-500 animate-pulse" />
            <span className="text-sm text-green-600">Live</span>
          </div>
          <div className="text-sm text-gray-500">
            อัปเดตล่าสุด: {currentTime.toLocaleTimeString('th-TH')}
          </div>
        </div>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {todayStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      {stat.changeType === 'increase' ? (
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                      )}
                      <span className={`text-sm ${
                        stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle>ยอดขายรายชั่วโมง (วันนี้)</CardTitle>
            <CardDescription>แสดงยอดขายตั้งแต่เปิดร้านจนถึงปัจจุบัน</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    `₿${value.toLocaleString()}`, 
                    name === 'sales' ? 'ยอดขาย' : 'จำนวนออเดอร์'
                  ]}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#FF6B6B" 
                  fill="#FF6B6B" 
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>สัดส่วนยอดขายตามประเภทอาหาร</CardTitle>
            <CardDescription>การกระจายยอดขายในแต่ละหมวดหมู่</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'สัดส่วน']} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Summary */}
      <Card>
        <CardHeader>
          <CardTitle>สรุปผลรายเดือน</CardTitle>
          <CardDescription>เปรียบเทียบยอดขาย ยอดซื้อเข้า กำไร และเงินเดือน</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => {
                  const labels = {
                    sales: 'ยอดขาย',
                    purchases: 'ยอดซื้อเข้า',
                    profit: 'กำไร',
                    salary: 'เงินเดือน'
                  };
                  return [`₿${value.toLocaleString()}`, labels[name]];
                }}
              />
              <Bar dataKey="sales" fill="#4ECDC4" name="sales" />
              <Bar dataKey="purchases" fill="#FF6B6B" name="purchases" />
              <Bar dataKey="profit" fill="#45B7D1" name="profit" />
              <Bar dataKey="salary" fill="#96CEB4" name="salary" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Employee Status */}
      <Card>
        <CardHeader>
          <CardTitle>สถานะพนักงาน</CardTitle>
          <CardDescription>ข้อมูลการเข้าทำงานของพนักงานวันนี้</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {employeeStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-xl font-bold text-gray-800">{stat.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>กิจกรรมล่าสุด (Real-time)</CardTitle>
          <CardDescription>รายการกิจกรรมที่เกิดขึ้นในระบบแบบ Real-time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { 
                time: currentTime.toLocaleTimeString('th-TH'), 
                action: 'มีการขายสินค้า', 
                detail: 'ข้าวผัดกุ้ง x2, น้ำส้ม x1', 
                amount: '₿320',
                type: 'sale'
              },
              { 
                time: '10:15', 
                action: 'พนักงานเข้างาน', 
                detail: 'สมชาย ใจดี เข้างานเวลา 10:00', 
                amount: '',
                type: 'checkin'
              },
              { 
                time: '09:45', 
                action: 'รับสินค้าเข้าคลัง', 
                detail: 'กุ้งสด 5 กก., ข้าวหอมมะลิ 10 กก.', 
                amount: '₿850',
                type: 'inventory'
              },
              { 
                time: '09:30', 
                action: 'เปิดกะการทำงาน', 
                detail: 'เปิดกะเช้า - แคชเชียร์: สมหญิง', 
                amount: '',
                type: 'shift'
              }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    activity.type === 'sale' ? 'bg-green-500' :
                    activity.type === 'checkin' ? 'bg-blue-500' :
                    activity.type === 'inventory' ? 'bg-purple-500' :
                    'bg-orange-500'
                  } ${index === 0 ? 'animate-pulse' : ''}`}></div>
                  <div>
                    <p className="font-medium text-gray-800">{activity.action}</p>
                    <p className="text-sm text-gray-500">{activity.detail}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{activity.time}</p>
                  {activity.amount && (
                    <p className="text-sm font-medium text-green-600">{activity.amount}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
