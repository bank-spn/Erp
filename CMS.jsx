import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Database, 
  FileText, 
  Users, 
  Shield, 
  Bell,
  Globe,
  Palette,
  Download,
  Upload,
  Save,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  AlertCircle,
  CheckCircle,
  Clock,
  Activity,
  Server,
  Wifi,
  WifiOff
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';

const CMS = () => {
  const [activeTab, setActiveTab] = useState('menu');
  const [searchTerm, setSearchTerm] = useState('');
  const [connectionStatus, setConnectionStatus] = useState('connected');

  // Sample menu data
  const [menuItems, setMenuItems] = useState([
    {
      id: 1,
      name: 'ข้าวผัดกุ้ง',
      category: 'จานหลัก',
      price: 120,
      cost: 45,
      description: 'ข้าวผัดกุ้งสด พร้อมผักสด',
      image: '/api/placeholder/150/150',
      status: 'active',
      lastUpdated: '2025-09-23'
    },
    {
      id: 2,
      name: 'ต้มยำกุ้ง',
      category: 'ซุป',
      price: 150,
      cost: 60,
      description: 'ต้มยำกุ้งรสจัด เผ็ดร้อน',
      image: '/api/placeholder/150/150',
      status: 'active',
      lastUpdated: '2025-09-23'
    },
    {
      id: 3,
      name: 'ผัดไทย',
      category: 'จานหลัก',
      price: 80,
      cost: 30,
      description: 'ผัดไทยรสชาติดั้งเดิม',
      image: '/api/placeholder/150/150',
      status: 'inactive',
      lastUpdated: '2025-09-22'
    }
  ]);

  // Sample audit log data
  const [auditLogs, setAuditLogs] = useState([
    {
      id: 1,
      timestamp: '2025-09-23 14:30:25',
      user: 'admin',
      action: 'UPDATE',
      module: 'Menu',
      description: 'อัปเดตราคาเมนู "ข้าวผัดกุ้ง" จาก ฿100 เป็น ฿120',
      ipAddress: '192.168.1.100'
    },
    {
      id: 2,
      timestamp: '2025-09-23 13:15:10',
      user: 'manager',
      action: 'CREATE',
      module: 'Employee',
      description: 'เพิ่มพนักงานใหม่ "สมศักดิ์ มีสุข"',
      ipAddress: '192.168.1.101'
    },
    {
      id: 3,
      timestamp: '2025-09-23 12:45:33',
      user: 'cashier1',
      action: 'DELETE',
      module: 'Transaction',
      description: 'ยกเลิกรายการขาย #TXN-230925-045',
      ipAddress: '192.168.1.102'
    },
    {
      id: 4,
      timestamp: '2025-09-23 11:20:15',
      user: 'admin',
      action: 'BACKUP',
      module: 'Database',
      description: 'สำรองข้อมูลฐานข้อมูลสำเร็จ',
      ipAddress: '192.168.1.100'
    }
  ]);

  // Sample reports data
  const [reports, setReports] = useState([
    {
      id: 1,
      name: 'รายงานยอดขายรายวัน',
      type: 'sales',
      lastGenerated: '2025-09-23 08:00:00',
      size: '2.5 MB',
      format: 'PDF'
    },
    {
      id: 2,
      name: 'รายงานสต็อกสินค้า',
      type: 'inventory',
      lastGenerated: '2025-09-23 07:30:00',
      size: '1.8 MB',
      format: 'Excel'
    },
    {
      id: 3,
      name: 'รายงานพนักงาน',
      type: 'hr',
      lastGenerated: '2025-09-22 18:00:00',
      size: '950 KB',
      format: 'PDF'
    }
  ]);

  const renderMenuManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">จัดการเมนูอาหาร</h2>
          <p className="text-gray-600">เพิ่ม แก้ไข และจัดการรายการเมนูอาหาร</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            นำเข้าเมนู
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            เพิ่มเมนูใหม่
          </Button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="ค้นหาเมนู..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            ตัวกรอง
          </Button>
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map(item => (
          <Card key={item.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start space-x-4">
                <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-400 text-xs">รูปภาพ</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{item.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      item.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {item.status === 'active' ? 'เปิดขาย' : 'ปิดขาย'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                  <p className="text-xs text-gray-500 mb-3">{item.description}</p>
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <p className="text-sm font-medium">ราคาขาย: ฿{item.price}</p>
                      <p className="text-xs text-gray-500">ต้นทุน: ฿{item.cost}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">กำไร</p>
                      <p className="text-sm font-medium text-green-600">฿{item.price - item.cost}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="w-3 h-3 mr-1" />
                      ดู
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="w-3 h-3 mr-1" />
                      แก้ไข
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">รายงานและส่งออกข้อมูล</h2>
          <p className="text-gray-600">สร้างและดาวน์โหลดรายงานต่างๆ</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          สร้างรายงานใหม่
        </Button>
      </div>

      {/* Report Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="w-5 h-5 mr-2 text-blue-500" />
              รายงานยอดขาย
            </CardTitle>
            <CardDescription>รายงานยอดขายรายวัน รายเดือน และรายปี</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                ยอดขายรายวัน
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                ยอดขายรายเดือน
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                สรุปยอดขายรายปี
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="w-5 h-5 mr-2 text-green-500" />
              รายงานสต็อก
            </CardTitle>
            <CardDescription>รายงานสินค้าคงคลังและการเคลื่อนไหว</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                สต็อกปัจจุบัน
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                สินค้าใกล้หมด
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                การเคลื่อนไหวสต็อก
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2 text-purple-500" />
              รายงานพนักงาน
            </CardTitle>
            <CardDescription>รายงานการทำงานและเงินเดือน</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                การเข้างาน
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                เงินเดือน
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                ประสิทธิภาพ
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>รายงานล่าสุด</CardTitle>
          <CardDescription>รายงานที่สร้างไว้แล้ว</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {reports.map(report => (
              <div key={report.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium">{report.name}</p>
                    <p className="text-sm text-gray-600">
                      สร้างเมื่อ: {new Date(report.lastGenerated).toLocaleString('th-TH')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="text-sm font-medium">{report.format}</p>
                    <p className="text-xs text-gray-500">{report.size}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAuditLog = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Audit Log</h2>
          <p className="text-gray-600">ติดตามการเปลี่ยนแปลงและกิจกรรมในระบบ</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            ส่งออก Log
          </Button>
          <Button variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            รีเฟรช
          </Button>
        </div>
      </div>

      {/* Filter Options */}
      <div className="flex space-x-4">
        <div className="flex-1">
          <Input placeholder="ค้นหา log..." />
        </div>
        <select className="px-3 py-2 border rounded-lg">
          <option>ทุกโมดูล</option>
          <option>Menu</option>
          <option>Employee</option>
          <option>Transaction</option>
          <option>Database</option>
        </select>
        <select className="px-3 py-2 border rounded-lg">
          <option>ทุกการกระทำ</option>
          <option>CREATE</option>
          <option>UPDATE</option>
          <option>DELETE</option>
          <option>BACKUP</option>
        </select>
      </div>

      {/* Audit Log Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-medium">เวลา</th>
                  <th className="text-left p-4 font-medium">ผู้ใช้</th>
                  <th className="text-left p-4 font-medium">การกระทำ</th>
                  <th className="text-left p-4 font-medium">โมดูล</th>
                  <th className="text-left p-4 font-medium">รายละเอียด</th>
                  <th className="text-left p-4 font-medium">IP Address</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map(log => (
                  <tr key={log.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{log.timestamp}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-medium">{log.user}</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        log.action === 'CREATE' ? 'bg-green-100 text-green-800' :
                        log.action === 'UPDATE' ? 'bg-blue-100 text-blue-800' :
                        log.action === 'DELETE' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm">{log.module}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-gray-600">{log.description}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-xs text-gray-500">{log.ipAddress}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">การตั้งค่าระบบ</h2>
        <p className="text-gray-600">จัดการการตั้งค่าและการเชื่อมต่อฐานข้อมูล</p>
      </div>

      {/* Database Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Database className="w-5 h-5 mr-2" />
            การตั้งค่าฐานข้อมูล
          </CardTitle>
          <CardDescription>จัดการการเชื่อมต่อและสำรองข้อมูล</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${
                connectionStatus === 'connected' ? 'bg-green-500' : 'bg-red-500'
              }`}></div>
              <div>
                <p className="font-medium">สถานะการเชื่อมต่อ</p>
                <p className="text-sm text-gray-600">
                  {connectionStatus === 'connected' ? 'เชื่อมต่อแล้ว' : 'ไม่สามารถเชื่อมต่อได้'}
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                ทดสอบการเชื่อมต่อ
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Database Host</label>
              <Input defaultValue="localhost" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Port</label>
              <Input defaultValue="3306" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Database Name</label>
              <Input defaultValue="restaurant_erp" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <Input defaultValue="admin" />
            </div>
          </div>

          <div className="flex space-x-2">
            <Button>
              <Save className="w-4 h-4 mr-2" />
              บันทึกการตั้งค่า
            </Button>
            <Button variant="outline">
              <Database className="w-4 h-4 mr-2" />
              สำรองข้อมูล
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* System Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="w-5 h-5 mr-2" />
            การตั้งค่าทั่วไป
          </CardTitle>
          <CardDescription>ตั้งค่าระบบและการแสดงผล</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">ชื่อร้าน</label>
              <Input defaultValue="ร้านอาหารดีลิเชียส" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">สกุลเงิน</label>
              <select className="w-full p-2 border rounded-lg">
                <option>บาท (THB)</option>
                <option>ดอลลาร์ (USD)</option>
                <option>ยูโร (EUR)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">เขตเวลา</label>
              <select className="w-full p-2 border rounded-lg">
                <option>Asia/Bangkok</option>
                <option>UTC</option>
                <option>America/New_York</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">ภาษา</label>
              <select className="w-full p-2 border rounded-lg">
                <option>ไทย</option>
                <option>English</option>
                <option>中文</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">โหมดออฟไลน์</p>
                <p className="text-sm text-gray-600">เปิดใช้งานเมื่อไม่มีอินเทอร์เน็ต</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Auto Sync</p>
                <p className="text-sm text-gray-600">ซิงค์ข้อมูลอัตโนมัติเมื่อกลับมาออนไลน์</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">การแจ้งเตือน</p>
                <p className="text-sm text-gray-600">รับการแจ้งเตือนสำคัญ</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>

          <Button>
            <Save className="w-4 h-4 mr-2" />
            บันทึกการตั้งค่า
          </Button>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="w-5 h-5 mr-2" />
            สถานะระบบ
          </CardTitle>
          <CardDescription>ตรวจสอบสถานะการทำงานของระบบ</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <div>
                <p className="font-medium">Database</p>
                <p className="text-sm text-green-600">ปกติ</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <Wifi className="w-8 h-8 text-green-500" />
              <div>
                <p className="font-medium">เครือข่าย</p>
                <p className="text-sm text-green-600">เชื่อมต่อแล้ว</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <Server className="w-8 h-8 text-green-500" />
              <div>
                <p className="font-medium">เซิร์ฟเวอร์</p>
                <p className="text-sm text-green-600">ทำงานปกติ</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
              <AlertCircle className="w-8 h-8 text-yellow-500" />
              <div>
                <p className="font-medium">สำรองข้อมูล</p>
                <p className="text-sm text-yellow-600">2 วันที่แล้ว</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Content Management System</h1>
        <p className="text-gray-600">ระบบจัดการข้อมูลส่วนกลาง รายงาน และการตั้งค่า</p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
          <Button
            variant={activeTab === 'menu' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('menu')}
          >
            <FileText className="w-4 h-4 mr-2" />
            จัดการเมนู
          </Button>
          <Button
            variant={activeTab === 'reports' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('reports')}
          >
            <Download className="w-4 h-4 mr-2" />
            รายงาน
          </Button>
          <Button
            variant={activeTab === 'audit' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('audit')}
          >
            <Shield className="w-4 h-4 mr-2" />
            Audit Log
          </Button>
          <Button
            variant={activeTab === 'settings' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('settings')}
          >
            <Settings className="w-4 h-4 mr-2" />
            ตั้งค่า
          </Button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'menu' && renderMenuManagement()}
      {activeTab === 'reports' && renderReports()}
      {activeTab === 'audit' && renderAuditLog()}
      {activeTab === 'settings' && renderSettings()}
    </div>
  );
};

export default CMS;
