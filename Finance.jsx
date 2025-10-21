import React, { useState, useEffect } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Calculator, 
  FileText, 
  CreditCard,
  Banknote,
  Receipt,
  PieChart,
  BarChart3,
  Calendar,
  Plus,
  Download,
  Upload,
  Eye,
  Edit,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';

const Finance = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // Sample financial data
  const [financialData, setFinancialData] = useState({
    revenue: {
      today: 15420,
      month: 485600,
      year: 5847200
    },
    expenses: {
      today: 8750,
      month: 287400,
      year: 3448800
    },
    profit: {
      today: 6670,
      month: 198200,
      year: 2398400
    },
    cashFlow: {
      inflow: 485600,
      outflow: 287400,
      net: 198200
    }
  });

  // Sample transactions
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      date: '2025-09-23',
      type: 'income',
      category: 'sales',
      description: 'ยอดขายประจำวัน',
      amount: 15420,
      paymentMethod: 'cash',
      reference: 'SALE-230925-001'
    },
    {
      id: 2,
      date: '2025-09-23',
      type: 'expense',
      category: 'inventory',
      description: 'ซื้อวัตถุดิบ - กุ้งสด',
      amount: 5400,
      paymentMethod: 'transfer',
      reference: 'PO-230925-001'
    },
    {
      id: 3,
      date: '2025-09-23',
      type: 'expense',
      category: 'salary',
      description: 'เงินเดือนพนักงาน',
      amount: 28000,
      paymentMethod: 'transfer',
      reference: 'PAY-230925-001'
    },
    {
      id: 4,
      date: '2025-09-22',
      type: 'income',
      category: 'sales',
      description: 'ยอดขายประจำวัน',
      amount: 18750,
      paymentMethod: 'mixed',
      reference: 'SALE-220925-001'
    }
  ]);

  // Sample P&L data
  const [plData, setPLData] = useState({
    revenue: {
      foodSales: 380000,
      beverageSales: 85600,
      deliveryFees: 20000,
      total: 485600
    },
    cogs: {
      foodCost: 152000,
      beverageCost: 25680,
      total: 177680
    },
    operatingExpenses: {
      rent: 45000,
      utilities: 12000,
      salaries: 85000,
      marketing: 8000,
      maintenance: 5000,
      insurance: 3500,
      other: 8220,
      total: 166720
    },
    grossProfit: 307920,
    netProfit: 141200
  });

  // Sample cash flow data
  const [cashFlowData, setCashFlowData] = useState([
    { month: 'ม.ค.', inflow: 450000, outflow: 320000, net: 130000 },
    { month: 'ก.พ.', inflow: 420000, outflow: 310000, net: 110000 },
    { month: 'มี.ค.', inflow: 480000, outflow: 340000, net: 140000 },
    { month: 'เม.ย.', inflow: 465000, outflow: 325000, net: 140000 },
    { month: 'พ.ค.', inflow: 510000, outflow: 360000, net: 150000 },
    { month: 'มิ.ย.', inflow: 495000, outflow: 350000, net: 145000 },
    { month: 'ก.ค.', inflow: 520000, outflow: 370000, net: 150000 },
    { month: 'ส.ค.', inflow: 505000, outflow: 355000, net: 150000 },
    { month: 'ก.ย.', inflow: 485600, outflow: 287400, net: 198200 }
  ]);

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">รายได้วันนี้</p>
                <p className="text-2xl font-bold text-green-600">₿{financialData.revenue.today.toLocaleString()}</p>
                <p className="text-xs text-green-500 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12.5%
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">ค่าใช้จ่ายวันนี้</p>
                <p className="text-2xl font-bold text-red-600">₿{financialData.expenses.today.toLocaleString()}</p>
                <p className="text-xs text-red-500 flex items-center mt-1">
                  <TrendingDown className="w-3 h-3 mr-1" />
                  +8.2%
                </p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">กำไรวันนี้</p>
                <p className="text-2xl font-bold text-blue-600">₿{financialData.profit.today.toLocaleString()}</p>
                <p className="text-xs text-green-500 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +18.7%
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Cash Flow สุทธิ</p>
                <p className="text-2xl font-bold text-purple-600">₿{financialData.cashFlow.net.toLocaleString()}</p>
                <p className="text-xs text-green-500 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +15.3%
                </p>
              </div>
              <BarChart3 className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Period Selector */}
      <div className="flex space-x-2">
        {[
          { id: 'day', name: 'วันนี้' },
          { id: 'week', name: 'สัปดาห์นี้' },
          { id: 'month', name: 'เดือนนี้' },
          { id: 'year', name: 'ปีนี้' }
        ].map(period => (
          <Button
            key={period.id}
            variant={selectedPeriod === period.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedPeriod(period.id)}
          >
            {period.name}
          </Button>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue vs Expenses Chart */}
        <Card>
          <CardHeader>
            <CardTitle>รายได้ vs ค่าใช้จ่าย</CardTitle>
            <CardDescription>เปรียบเทียบรายได้และค่าใช้จ่ายรายเดือน</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-2">
              {cashFlowData.slice(-6).map((data, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="w-full flex flex-col space-y-1">
                    <div 
                      className="bg-green-500 rounded-t"
                      style={{ height: `${(data.inflow / 600000) * 200}px` }}
                    ></div>
                    <div 
                      className="bg-red-500 rounded-b"
                      style={{ height: `${(data.outflow / 600000) * 200}px` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-600">{data.month}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center space-x-4 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-sm">รายได้</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span className="text-sm">ค่าใช้จ่าย</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cash Flow Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Cash Flow สุทธิ</CardTitle>
            <CardDescription>กระแสเงินสดสุทธิรายเดือน</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-2">
              {cashFlowData.slice(-6).map((data, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div 
                    className="bg-blue-500 rounded w-full"
                    style={{ height: `${(data.net / 200000) * 200}px` }}
                  ></div>
                  <span className="text-xs text-gray-600">{data.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>ธุรกรรมล่าสุด</CardTitle>
          <CardDescription>รายการเงินเข้า-ออกล่าสุด</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {transactions.slice(0, 5).map(transaction => (
              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'income' ? 
                      <TrendingUp className="w-5 h-5 text-green-600" /> : 
                      <TrendingDown className="w-5 h-5 text-red-600" />
                    }
                  </div>
                  <div>
                    <p className="font-medium">{transaction.description}</p>
                    <p className="text-sm text-gray-600">{transaction.date} • {transaction.reference}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}₿{transaction.amount.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600 capitalize">{transaction.paymentMethod}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderProfitLoss = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">งบกำไรขาดทุน (P&L)</h2>
          <p className="text-gray-600">รายงานกำไรขาดทุนประจำเดือน กันยายน 2025</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            ส่งออก PDF
          </Button>
          <Button variant="outline">
            <Calculator className="w-4 h-4 mr-2" />
            คำนวณใหม่
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="space-y-6">
            {/* Revenue Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">รายได้</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">ยอดขายอาหาร</span>
                  <span className="font-medium">₿{plData.revenue.foodSales.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ยอดขายเครื่องดื่ม</span>
                  <span className="font-medium">₿{plData.revenue.beverageSales.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ค่าส่งอาหาร</span>
                  <span className="font-medium">₿{plData.revenue.deliveryFees.toLocaleString()}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-bold">
                    <span>รายได้รวม</span>
                    <span className="text-green-600">₿{plData.revenue.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* COGS Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">ต้นทุนขาย (COGS)</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">ต้นทุนอาหาร</span>
                  <span className="font-medium">₿{plData.cogs.foodCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ต้นทุนเครื่องดื่ม</span>
                  <span className="font-medium">₿{plData.cogs.beverageCost.toLocaleString()}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-bold">
                    <span>ต้นทุนขายรวม</span>
                    <span className="text-red-600">₿{plData.cogs.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex justify-between font-bold text-lg">
                <span>กำไรขั้นต้น</span>
                <span className="text-green-600">₿{plData.grossProfit.toLocaleString()}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Gross Margin: {((plData.grossProfit / plData.revenue.total) * 100).toFixed(1)}%
              </p>
            </div>

            {/* Operating Expenses */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">ค่าใช้จ่ายในการดำเนินงาน</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">ค่าเช่า</span>
                  <span className="font-medium">₿{plData.operatingExpenses.rent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ค่าสาธารณูปโภค</span>
                  <span className="font-medium">₿{plData.operatingExpenses.utilities.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">เงินเดือนพนักงาน</span>
                  <span className="font-medium">₿{plData.operatingExpenses.salaries.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ค่าการตลาด</span>
                  <span className="font-medium">₿{plData.operatingExpenses.marketing.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ค่าบำรุงรักษา</span>
                  <span className="font-medium">₿{plData.operatingExpenses.maintenance.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ค่าประกันภัย</span>
                  <span className="font-medium">₿{plData.operatingExpenses.insurance.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">อื่นๆ</span>
                  <span className="font-medium">₿{plData.operatingExpenses.other.toLocaleString()}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-bold">
                    <span>ค่าใช้จ่ายรวม</span>
                    <span className="text-red-600">₿{plData.operatingExpenses.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex justify-between font-bold text-xl">
                <span>กำไรสุทธิ</span>
                <span className="text-blue-600">₿{plData.netProfit.toLocaleString()}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Net Margin: {((plData.netProfit / plData.revenue.total) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderCashiers = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">ระบบแคชเชียร์</h2>
          <p className="text-gray-600">จัดการเงินสดและการชำระเงิน</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Receipt className="w-4 h-4 mr-2" />
            พิมพ์รายงาน
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            เปิดกะใหม่
          </Button>
        </div>
      </div>

      {/* Cashier Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">เงินสดในลิ้นชัก</p>
                <p className="text-2xl font-bold text-green-600">₿12,450</p>
              </div>
              <Banknote className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">ยอดขายบัตร</p>
                <p className="text-2xl font-bold text-blue-600">₿8,970</p>
              </div>
              <CreditCard className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">ยอดรวมวันนี้</p>
                <p className="text-2xl font-bold text-purple-600">₿21,420</p>
              </div>
              <Calculator className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cash Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>จัดการเงินสด</CardTitle>
            <CardDescription>เพิ่ม-ลดเงินในลิ้นชัก</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">ประเภทรายการ</label>
              <select className="w-full p-2 border rounded-lg">
                <option>เลือกประเภท...</option>
                <option>เพิ่มเงินทอน</option>
                <option>ถอนเงิน</option>
                <option>ปรับยอด</option>
                <option>อื่นๆ</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">จำนวนเงิน</label>
              <Input placeholder="0.00" type="number" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">หมายเหตุ</label>
              <textarea 
                className="w-full p-2 border rounded-lg" 
                rows="3" 
                placeholder="ระบุรายละเอียด..."
              ></textarea>
            </div>
            <Button className="w-full">
              <Banknote className="w-4 h-4 mr-2" />
              บันทึกรายการ
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>รายการเงินสดวันนี้</CardTitle>
            <CardDescription>ประวัติการเคลื่อนไหวเงินสด</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { time: '08:00', type: 'เพิ่มเงินทอน', amount: 5000, note: 'เงินทอนเริ่มกะ' },
                { time: '12:30', type: 'ถอนเงิน', amount: -2000, note: 'ส่งเงินเข้าธนาคาร' },
                { time: '15:45', type: 'ปรับยอด', amount: 150, note: 'ปรับยอดจากการตรวจนับ' }
              ].map((record, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{record.type}</p>
                    <p className="text-sm text-gray-600">{record.time} - {record.note}</p>
                  </div>
                  <span className={`font-bold ${
                    record.amount > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {record.amount > 0 ? '+' : ''}₿{Math.abs(record.amount).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* End of Day Report */}
      <Card>
        <CardHeader>
          <CardTitle>รายงานปิดกะ</CardTitle>
          <CardDescription>สรุปยอดขายและเงินสดประจำวัน</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">สรุปยอดขาย</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>ยอดขายเงินสด</span>
                  <span>₿12,450</span>
                </div>
                <div className="flex justify-between">
                  <span>ยอดขายบัตร</span>
                  <span>₿8,970</span>
                </div>
                <div className="flex justify-between">
                  <span>ยอดขายโอนเงิน</span>
                  <span>₿3,250</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-bold">
                    <span>รวมทั้งหมด</span>
                    <span>₿24,670</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">สรุปเงินสด</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>เงินเริ่มกะ</span>
                  <span>₿5,000</span>
                </div>
                <div className="flex justify-between">
                  <span>เงินสดรับ</span>
                  <span>₿12,450</span>
                </div>
                <div className="flex justify-between">
                  <span>เงินถอน</span>
                  <span>-₿2,000</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-bold">
                    <span>เงินสดคงเหลือ</span>
                    <span>₿15,450</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex space-x-2">
            <Button variant="outline" className="flex-1">
              <Eye className="w-4 h-4 mr-2" />
              ดูรายละเอียด
            </Button>
            <Button className="flex-1">
              <Receipt className="w-4 h-4 mr-2" />
              ปิดกะ
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Finance & Accounting</h1>
        <p className="text-gray-600">ระบบบัญชีและการเงิน จัดการ Cash Flow และรายงานทางการเงิน</p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
          <Button
            variant={activeTab === 'overview' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('overview')}
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            ภาพรวม
          </Button>
          <Button
            variant={activeTab === 'pl' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('pl')}
          >
            <FileText className="w-4 h-4 mr-2" />
            P&L
          </Button>
          <Button
            variant={activeTab === 'cashiers' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('cashiers')}
          >
            <Calculator className="w-4 h-4 mr-2" />
            แคชเชียร์
          </Button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'pl' && renderProfitLoss()}
      {activeTab === 'cashiers' && renderCashiers()}
    </div>
  );
};

export default Finance;
