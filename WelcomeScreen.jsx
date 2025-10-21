import React from 'react';
import { 
  BarChart3, 
  ShoppingCart, 
  Package, 
  DollarSign, 
  Users, 
  Settings,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';

const WelcomeScreen = ({ onNavigate }) => {
  const widgets = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      description: 'แดshboard แสดงสถิติข้อมูลแบบ Real-time',
      icon: BarChart3,
      color: 'bg-blue-500',
      stats: '15 รายงาน',
      trend: '+12%'
    },
    {
      id: 'pos',
      title: 'POS System',
      description: 'ระบบขายหน้าร้าน เปิดบิลได้ใน 3 คลิก',
      icon: ShoppingCart,
      color: 'bg-green-500',
      stats: '24 รายการ',
      trend: '+8%'
    },
    {
      id: 'inventory',
      title: 'Inventory',
      description: 'จัดการสต็อกสินค้า PR/PO/GR',
      icon: Package,
      color: 'bg-purple-500',
      stats: '156 รายการ',
      trend: '-2%'
    },
    {
      id: 'finance',
      title: 'Finance',
      description: 'ระบบบัญชีและการเงิน',
      icon: DollarSign,
      color: 'bg-yellow-500',
      stats: '₿45,230',
      trend: '+15%'
    },
    {
      id: 'hrm',
      title: 'HRM',
      description: 'จัดการทรัพยากรบุคคล',
      icon: Users,
      color: 'bg-red-500',
      stats: '12 คน',
      trend: '0%'
    },
    {
      id: 'cms',
      title: 'CMS & Settings',
      description: 'จัดการข้อมูลส่วนกลาง',
      icon: Settings,
      color: 'bg-gray-500',
      stats: '8 โมดูล',
      trend: '+3%'
    }
  ];

  const quickStats = [
    {
      title: 'ยอดขายวันนี้',
      value: '₿12,450',
      change: '+8.2%',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      title: 'คำสั่งซื้อรอดำเนินการ',
      value: '23',
      change: '+2',
      icon: Clock,
      color: 'text-orange-600'
    },
    {
      title: 'พนักงานที่ทำงาน',
      value: '8/12',
      change: '67%',
      icon: CheckCircle,
      color: 'text-blue-600'
    },
    {
      title: 'สินค้าใกล้หมด',
      value: '5',
      change: '-1',
      icon: AlertCircle,
      color: 'text-red-600'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          ยินดีต้อนรับสู่ Restaurant ERP System
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          ระบบ ERP ครบครันสำหรับร้านอาหาร จัดการทุกด้านของธุรกิจในที่เดียว 
          ตั้งแต่การขาย คลังสินค้า การเงิน ไปจนถึงการจัดการพนักงาน
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                    <p className={`text-sm ${stat.color}`}>{stat.change}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {widgets.map((widget) => {
          const Icon = widget.icon;
          return (
            <Card 
              key={widget.id} 
              className="hover:shadow-lg transition-all duration-300 cursor-pointer group hover:-translate-y-1"
              onClick={() => onNavigate(widget.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 ${widget.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">{widget.stats}</p>
                    <p className={`text-sm font-medium ${
                      widget.trend.startsWith('+') ? 'text-green-600' : 
                      widget.trend.startsWith('-') ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {widget.trend}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg mb-2 group-hover:text-orange-600 transition-colors">
                  {widget.title}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {widget.description}
                </CardDescription>
                <Button 
                  variant="outline" 
                  className="w-full mt-4 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-all"
                >
                  เข้าใช้งาน
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>กิจกรรมล่าสุด</CardTitle>
          <CardDescription>รายการกิจกรรมที่เกิดขึ้นในระบบ</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { time: '10:30', action: 'มีการขายสินค้า', detail: 'ข้าวผัดกุ้ง x2, น้ำส้ม x1', amount: '₿320' },
              { time: '10:15', action: 'พนักงานเข้างาน', detail: 'สมชาย ใจดี เข้างานเวลา 10:00', amount: '' },
              { time: '09:45', action: 'รับสินค้าเข้าคลัง', detail: 'กุ้งสด 5 กก., ข้าวหอมมะลิ 10 กก.', amount: '₿850' },
              { time: '09:30', action: 'เปิดกะการทำงาน', detail: 'เปิดกะเช้า - แคชเชียร์: สมหญิง', amount: '' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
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

export default WelcomeScreen;
