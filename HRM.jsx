import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Calendar, 
  Clock, 
  DollarSign,
  UserCheck,
  UserX,
  Edit,
  Eye,
  Download,
  Upload,
  Calculator,
  CreditCard,
  AlertCircle,
  CheckCircle,
  FileText
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';

const HRM = () => {
  const [activeTab, setActiveTab] = useState('employees');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  // Sample employee data
  const [employees, setEmployees] = useState([
    {
      id: 1,
      employeeId: 'EMP001',
      firstName: 'สมชาย',
      lastName: 'ใจดี',
      position: 'หัวหน้าครัว',
      department: 'kitchen',
      salary: 25000,
      hireDate: '2023-01-15',
      status: 'active',
      phone: '081-234-5678',
      email: 'somchai@restaurant.com',
      workSchedule: 'full-time',
      avatar: '/api/placeholder/100/100'
    },
    {
      id: 2,
      employeeId: 'EMP002',
      firstName: 'สมหญิง',
      lastName: 'ใจดี',
      position: 'แคชเชียร์',
      department: 'front',
      salary: 18000,
      hireDate: '2023-03-01',
      status: 'active',
      phone: '081-234-5679',
      email: 'somying@restaurant.com',
      workSchedule: 'full-time',
      avatar: '/api/placeholder/100/100'
    },
    {
      id: 3,
      employeeId: 'EMP003',
      firstName: 'สมศักดิ์',
      lastName: 'มีสุข',
      position: 'พนักงานเสิร์ฟ',
      department: 'service',
      salary: 15000,
      hireDate: '2023-06-15',
      status: 'active',
      phone: '081-234-5680',
      email: 'somsak@restaurant.com',
      workSchedule: 'part-time',
      avatar: '/api/placeholder/100/100'
    },
    {
      id: 4,
      employeeId: 'EMP004',
      firstName: 'สมปอง',
      lastName: 'รักงาน',
      position: 'ผู้ช่วยครัว',
      department: 'kitchen',
      salary: 12000,
      hireDate: '2023-08-01',
      status: 'leave',
      phone: '081-234-5681',
      email: 'sompong@restaurant.com',
      workSchedule: 'full-time',
      avatar: '/api/placeholder/100/100'
    }
  ]);

  // Sample attendance data
  const [attendanceData, setAttendanceData] = useState([
    {
      id: 1,
      employeeId: 'EMP001',
      employeeName: 'สมชาย ใจดี',
      date: '2025-09-23',
      checkIn: '08:00',
      checkOut: '17:00',
      workHours: 9,
      overtime: 1,
      status: 'present'
    },
    {
      id: 2,
      employeeId: 'EMP002',
      employeeName: 'สมหญิง ใจดี',
      date: '2025-09-23',
      checkIn: '09:00',
      checkOut: '18:00',
      workHours: 9,
      overtime: 0,
      status: 'present'
    },
    {
      id: 3,
      employeeId: 'EMP003',
      employeeName: 'สมศักดิ์ มีสุข',
      date: '2025-09-23',
      checkIn: '10:00',
      checkOut: '14:00',
      workHours: 4,
      overtime: 0,
      status: 'present'
    },
    {
      id: 4,
      employeeId: 'EMP004',
      employeeName: 'สมปอง รักงาน',
      date: '2025-09-23',
      checkIn: null,
      checkOut: null,
      workHours: 0,
      overtime: 0,
      status: 'leave'
    }
  ]);

  // Sample payroll data
  const [payrollData, setPayrollData] = useState([
    {
      id: 1,
      employeeId: 'EMP001',
      employeeName: 'สมชาย ใจดี',
      month: '2025-09',
      baseSalary: 25000,
      overtime: 2500,
      bonus: 1000,
      deductions: 500,
      netSalary: 28000,
      status: 'pending'
    },
    {
      id: 2,
      employeeId: 'EMP002',
      employeeName: 'สมหญิง ใจดี',
      month: '2025-09',
      baseSalary: 18000,
      overtime: 0,
      bonus: 500,
      deductions: 300,
      netSalary: 18200,
      status: 'paid'
    }
  ]);

  const departments = [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'kitchen', name: 'ครัว' },
    { id: 'front', name: 'หน้าร้าน' },
    { id: 'service', name: 'เสิร์ฟ' },
    { id: 'management', name: 'ผู้บริหาร' }
  ];

  // Filter employees
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || emp.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  // Calculate summary statistics
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(emp => emp.status === 'active').length;
  const presentToday = attendanceData.filter(att => att.status === 'present').length;
  const onLeaveToday = attendanceData.filter(att => att.status === 'leave').length;

  const renderEmployees = () => (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">พนักงานทั้งหมด</p>
                <p className="text-2xl font-bold text-gray-800">{totalEmployees}</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">พนักงานที่ทำงาน</p>
                <p className="text-2xl font-bold text-green-600">{activeEmployees}</p>
              </div>
              <UserCheck className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">เข้างานวันนี้</p>
                <p className="text-2xl font-bold text-blue-600">{presentToday}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">ลาวันนี้</p>
                <p className="text-2xl font-bold text-orange-600">{onLeaveToday}</p>
              </div>
              <UserX className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="ค้นหาพนักงาน..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex space-x-2">
          {departments.map(dept => (
            <Button
              key={dept.id}
              variant={selectedDepartment === dept.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedDepartment(dept.id)}
            >
              {dept.name}
            </Button>
          ))}
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          เพิ่มพนักงาน
        </Button>
      </div>

      {/* Employee Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map(employee => (
          <Card key={employee.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-gray-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{employee.firstName} {employee.lastName}</h3>
                  <p className="text-sm text-gray-600">{employee.position}</p>
                  <p className="text-xs text-gray-500">{employee.employeeId}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    employee.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                  }`}>
                    {employee.status === 'active' ? 'ทำงาน' : 'ลา'}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">แผนก:</span>
                  <span>{departments.find(d => d.id === employee.department)?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">เงินเดือน:</span>
                  <span className="font-medium">₿{employee.salary.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">วันที่เริ่มงาน:</span>
                  <span>{new Date(employee.hireDate).toLocaleDateString('th-TH')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ประเภท:</span>
                  <span>{employee.workSchedule === 'full-time' ? 'เต็มเวลา' : 'พาร์ทไทม์'}</span>
                </div>
              </div>

              <div className="flex space-x-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="w-4 h-4 mr-2" />
                  ดู
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="w-4 h-4 mr-2" />
                  แก้ไข
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderAttendance = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">การลงเวลาเข้า-ออกงาน</h2>
          <p className="text-gray-600">ติดตามการเข้างานของพนักงาน</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            ส่งออกรายงาน
          </Button>
          <Button>
            <Clock className="w-4 h-4 mr-2" />
            ลงเวลาด้วยตนเอง
          </Button>
        </div>
      </div>

      {/* Today's Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>การเข้างานวันนี้ ({new Date().toLocaleDateString('th-TH')})</CardTitle>
          <CardDescription>สถานะการเข้างานของพนักงานทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">รหัสพนักงาน</th>
                  <th className="text-left p-3">ชื่อ-นามสกุล</th>
                  <th className="text-left p-3">เวลาเข้างาน</th>
                  <th className="text-left p-3">เวลาออกงาน</th>
                  <th className="text-left p-3">ชั่วโมงทำงาน</th>
                  <th className="text-left p-3">โอที</th>
                  <th className="text-left p-3">สถานะ</th>
                  <th className="text-left p-3">การจัดการ</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map(record => (
                  <tr key={record.id} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">{record.employeeId}</td>
                    <td className="p-3">{record.employeeName}</td>
                    <td className="p-3">
                      {record.checkIn ? (
                        <span className="text-green-600">{record.checkIn}</span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="p-3">
                      {record.checkOut ? (
                        <span className="text-blue-600">{record.checkOut}</span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="p-3">{record.workHours} ชม.</td>
                    <td className="p-3">{record.overtime} ชม.</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        record.status === 'present' ? 'bg-green-100 text-green-800' : 
                        record.status === 'leave' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {record.status === 'present' ? 'เข้างาน' : 
                         record.status === 'leave' ? 'ลา' : 'ขาดงาน'}
                      </span>
                    </td>
                    <td className="p-3">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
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

  const renderPayroll = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">ระบบเงินเดือน (Payroll)</h2>
          <p className="text-gray-600">จัดการการจ่ายเงินเดือนและสวัสดิการ</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Calculator className="w-4 h-4 mr-2" />
            คำนวณเงินเดือน
          </Button>
          <Button>
            <CreditCard className="w-4 h-4 mr-2" />
            จ่ายเงินเดือน
          </Button>
        </div>
      </div>

      {/* Payroll Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">เงินเดือนรวม (เดือนนี้)</p>
                <p className="text-2xl font-bold text-gray-800">₿46,200</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">จ่ายแล้ว</p>
                <p className="text-2xl font-bold text-green-600">₿18,200</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">รอจ่าย</p>
                <p className="text-2xl font-bold text-orange-600">₿28,000</p>
              </div>
              <AlertCircle className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payroll Table */}
      <Card>
        <CardHeader>
          <CardTitle>รายการเงินเดือนประจำเดือน กันยายน 2025</CardTitle>
          <CardDescription>รายละเอียดการคำนวณเงินเดือนของพนักงาน</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">รหัสพนักงาน</th>
                  <th className="text-left p-3">ชื่อ-นามสกุล</th>
                  <th className="text-left p-3">เงินเดือนพื้นฐาน</th>
                  <th className="text-left p-3">โอที</th>
                  <th className="text-left p-3">โบนัส</th>
                  <th className="text-left p-3">หัก</th>
                  <th className="text-left p-3">สุทธิ</th>
                  <th className="text-left p-3">สถานะ</th>
                  <th className="text-left p-3">การจัดการ</th>
                </tr>
              </thead>
              <tbody>
                {payrollData.map(payroll => (
                  <tr key={payroll.id} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">{payroll.employeeId}</td>
                    <td className="p-3">{payroll.employeeName}</td>
                    <td className="p-3">₿{payroll.baseSalary.toLocaleString()}</td>
                    <td className="p-3">₿{payroll.overtime.toLocaleString()}</td>
                    <td className="p-3">₿{payroll.bonus.toLocaleString()}</td>
                    <td className="p-3 text-red-600">₿{payroll.deductions.toLocaleString()}</td>
                    <td className="p-3 font-bold">₿{payroll.netSalary.toLocaleString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        payroll.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {payroll.status === 'paid' ? 'จ่ายแล้ว' : 'รอจ่าย'}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        {payroll.status === 'pending' && (
                          <Button size="sm">
                            <CreditCard className="w-4 h-4 mr-2" />
                            จ่าย
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Advance Payment Section */}
      <Card>
        <CardHeader>
          <CardTitle>ระบบเบิกเงินล่วงหน้า</CardTitle>
          <CardDescription>จัดการคำขอเบิกเงินล่วงหน้าของพนักงาน</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">สร้างคำขอเบิกเงินใหม่</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">เลือกพนักงาน</label>
                  <select className="w-full p-2 border rounded-lg">
                    <option>เลือกพนักงาน...</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.firstName} {emp.lastName} ({emp.employeeId})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">จำนวนเงิน</label>
                  <Input placeholder="0.00" type="number" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">เหตุผล</label>
                  <textarea 
                    className="w-full p-2 border rounded-lg" 
                    rows="3" 
                    placeholder="ระบุเหตุผลในการขอเบิกเงินล่วงหน้า..."
                  ></textarea>
                </div>
                <Button className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  ส่งคำขอ
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">คำขอที่รออนุมัติ</h4>
              <div className="space-y-3">
                {[
                  { employee: 'สมชาย ใจดี', amount: 5000, reason: 'ค่าใช้จ่ายฉุกเฉิน', date: '2025-09-23' },
                  { employee: 'สมศักดิ์ มีสุข', amount: 3000, reason: 'ค่ารักษาพยาบาล', date: '2025-09-22' }
                ].map((request, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium">{request.employee}</p>
                        <p className="text-sm text-gray-600">{request.date}</p>
                      </div>
                      <p className="font-bold text-orange-600">₿{request.amount.toLocaleString()}</p>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{request.reason}</p>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">ปฏิเสธ</Button>
                      <Button size="sm">อนุมัติ</Button>
                    </div>
                  </div>
                ))}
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
        <h1 className="text-3xl font-bold text-gray-800">Human Resource Management</h1>
        <p className="text-gray-600">ระบบจัดการทรัพยากรบุคคล การลงเวลา และเงินเดือน</p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
          <Button
            variant={activeTab === 'employees' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('employees')}
          >
            <Users className="w-4 h-4 mr-2" />
            พนักงาน
          </Button>
          <Button
            variant={activeTab === 'attendance' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('attendance')}
          >
            <Clock className="w-4 h-4 mr-2" />
            ลงเวลา
          </Button>
          <Button
            variant={activeTab === 'payroll' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('payroll')}
          >
            <DollarSign className="w-4 h-4 mr-2" />
            เงินเดือน
          </Button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'employees' && renderEmployees()}
      {activeTab === 'attendance' && renderAttendance()}
      {activeTab === 'payroll' && renderPayroll()}
    </div>
  );
};

export default HRM;
