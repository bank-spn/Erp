import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  AlertTriangle, 
  TrendingDown, 
  TrendingUp,
  FileText,
  ShoppingCart,
  Truck,
  Trash2,
  Edit,
  Eye,
  Download,
  Upload,
  BarChart3
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';

const Inventory = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showPRForm, setShowPRForm] = useState(false);

  // Sample inventory data
  const [inventoryItems, setInventoryItems] = useState([
    {
      id: 1,
      name: 'กุ้งสด',
      category: 'seafood',
      currentStock: 15,
      minStock: 20,
      maxStock: 100,
      unit: 'กก.',
      costPrice: 180,
      lastUpdated: '2025-09-23',
      supplier: 'ตลาดสดเซ็นทรัล',
      status: 'low'
    },
    {
      id: 2,
      name: 'ข้าวหอมมะลิ',
      category: 'grain',
      currentStock: 45,
      minStock: 30,
      maxStock: 200,
      unit: 'กก.',
      costPrice: 35,
      lastUpdated: '2025-09-23',
      supplier: 'บริษัท ข้าวไทย',
      status: 'normal'
    },
    {
      id: 3,
      name: 'น้ำมันพืช',
      category: 'oil',
      currentStock: 8,
      minStock: 10,
      maxStock: 50,
      unit: 'ลิตร',
      costPrice: 45,
      lastUpdated: '2025-09-22',
      supplier: 'ร้านขายส่งอาหาร',
      status: 'low'
    },
    {
      id: 4,
      name: 'ผักสด',
      category: 'vegetable',
      currentStock: 25,
      minStock: 15,
      maxStock: 80,
      unit: 'กก.',
      costPrice: 25,
      lastUpdated: '2025-09-23',
      supplier: 'ตลาดสดท้องถิ่น',
      status: 'normal'
    }
  ]);

  // Sample PR/PO/GR data
  const [purchaseRequests, setPurchaseRequests] = useState([
    {
      id: 'PR001',
      date: '2025-09-23',
      requestedBy: 'สมชาย ใจดี',
      status: 'pending',
      items: [
        { productId: 1, productName: 'กุ้งสด', quantity: 30, unit: 'กก.' },
        { productId: 3, productName: 'น้ำมันพืช', quantity: 20, unit: 'ลิตร' }
      ],
      totalValue: 6300
    },
    {
      id: 'PR002',
      date: '2025-09-22',
      requestedBy: 'สมหญิง ใจดี',
      status: 'approved',
      items: [
        { productId: 2, productName: 'ข้าวหอมมะลิ', quantity: 50, unit: 'กก.' }
      ],
      totalValue: 1750
    }
  ]);

  const categories = [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'seafood', name: 'อาหารทะเล' },
    { id: 'grain', name: 'ข้าว/เมล็ดพืช' },
    { id: 'vegetable', name: 'ผักสด' },
    { id: 'oil', name: 'น้ำมัน/เครื่องปรุง' },
    { id: 'meat', name: 'เนื้อสัตว์' }
  ];

  // Filter inventory items
  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate summary statistics
  const totalItems = inventoryItems.length;
  const lowStockItems = inventoryItems.filter(item => item.currentStock <= item.minStock).length;
  const totalValue = inventoryItems.reduce((sum, item) => sum + (item.currentStock * item.costPrice), 0);
  const outOfStockItems = inventoryItems.filter(item => item.currentStock === 0).length;

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">รายการสินค้าทั้งหมด</p>
                <p className="text-2xl font-bold text-gray-800">{totalItems}</p>
              </div>
              <Package className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">สินค้าใกล้หมด</p>
                <p className="text-2xl font-bold text-orange-600">{lowStockItems}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">มูลค่าสต็อกรวม</p>
                <p className="text-2xl font-bold text-green-600">₿{totalValue.toLocaleString()}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">สินค้าหมดสต็อก</p>
                <p className="text-2xl font-bold text-red-600">{outOfStockItems}</p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="ค้นหาสินค้า..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex space-x-2">
          {categories.map(category => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>
        <Button onClick={() => setShowAddProduct(true)}>
          <Plus className="w-4 h-4 mr-2" />
          เพิ่มสินค้า
        </Button>
      </div>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>รายการสินค้าคงคลัง</CardTitle>
          <CardDescription>ข้อมูลสินค้าและสต็อกปัจจุบัน</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">รหัส</th>
                  <th className="text-left p-3">ชื่อสินค้า</th>
                  <th className="text-left p-3">หมวดหมู่</th>
                  <th className="text-left p-3">สต็อกปัจจุบัน</th>
                  <th className="text-left p-3">สต็อกขั้นต่ำ</th>
                  <th className="text-left p-3">ราคาต้นทุน</th>
                  <th className="text-left p-3">มูลค่า</th>
                  <th className="text-left p-3">สถานะ</th>
                  <th className="text-left p-3">การจัดการ</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map(item => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">#{item.id.toString().padStart(3, '0')}</td>
                    <td className="p-3 font-medium">{item.name}</td>
                    <td className="p-3">{categories.find(c => c.id === item.category)?.name}</td>
                    <td className="p-3">
                      <span className={`font-medium ${item.status === 'low' ? 'text-orange-600' : 'text-gray-800'}`}>
                        {item.currentStock} {item.unit}
                      </span>
                    </td>
                    <td className="p-3">{item.minStock} {item.unit}</td>
                    <td className="p-3">₿{item.costPrice}</td>
                    <td className="p-3">₿{(item.currentStock * item.costPrice).toLocaleString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        item.status === 'low' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {item.status === 'low' ? 'ใกล้หมด' : 'ปกติ'}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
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

  const renderPurchaseRequests = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Purchase Requests (PR)</h2>
          <p className="text-gray-600">จัดการใบขอซื้อสินค้า</p>
        </div>
        <Button onClick={() => setShowPRForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          สร้าง PR ใหม่
        </Button>
      </div>

      <div className="grid gap-4">
        {purchaseRequests.map(pr => (
          <Card key={pr.id}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{pr.id}</h3>
                  <p className="text-sm text-gray-600">วันที่: {pr.date}</p>
                  <p className="text-sm text-gray-600">ผู้ขอ: {pr.requestedBy}</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    pr.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {pr.status === 'pending' ? 'รออนุมัติ' : 'อนุมัติแล้ว'}
                  </span>
                  <p className="text-lg font-bold text-gray-800 mt-2">₿{pr.totalValue.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium">รายการสินค้า:</h4>
                {pr.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>{item.productName}</span>
                    <span>{item.quantity} {item.unit}</span>
                  </div>
                ))}
              </div>

              <div className="flex space-x-2 mt-4">
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  ดูรายละเอียด
                </Button>
                {pr.status === 'pending' && (
                  <>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      แก้ไข
                    </Button>
                    <Button size="sm">
                      อนุมัติ
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderWasteManagement = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">การจัดการของเสีย</h2>
        <p className="text-gray-600">บันทึกและติดตามของเสียในร้าน</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>บันทึกของเสีย</CardTitle>
          <CardDescription>กรอกข้อมูลสินค้าที่เสียหาย หมดอายุ หรือไม่สามารถใช้งานได้</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">เลือกสินค้า</label>
              <select className="w-full p-2 border rounded-lg">
                <option>เลือกสินค้า...</option>
                {inventoryItems.map(item => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">จำนวนที่เสีย</label>
              <Input placeholder="0" type="number" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">สาเหตุ</label>
              <select className="w-full p-2 border rounded-lg">
                <option>เลือกสาเหตุ...</option>
                <option>หมดอายุ</option>
                <option>เสียหาย</option>
                <option>เน่าเสีย</option>
                <option>อื่นๆ</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">วันที่</label>
              <Input type="date" defaultValue="2025-09-23" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">หมายเหตุ</label>
            <textarea 
              className="w-full p-2 border rounded-lg" 
              rows="3" 
              placeholder="รายละเอียดเพิ่มเติม..."
            ></textarea>
          </div>
          <Button>
            <Trash2 className="w-4 h-4 mr-2" />
            บันทึกของเสีย
          </Button>
        </CardContent>
      </Card>

      {/* Waste History */}
      <Card>
        <CardHeader>
          <CardTitle>ประวัติของเสีย</CardTitle>
          <CardDescription>รายการของเสียที่บันทึกไว้</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: '2025-09-23', item: 'กุ้งสด', quantity: '2 กก.', reason: 'เน่าเสีย', value: 360 },
              { date: '2025-09-22', item: 'ผักสด', quantity: '1 กก.', reason: 'เหี่ยวแห้ง', value: 25 },
              { date: '2025-09-21', item: 'ข้าวหอมมะลิ', quantity: '0.5 กก.', reason: 'มีแมลง', value: 17.5 }
            ].map((waste, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{waste.item}</p>
                  <p className="text-sm text-gray-600">{waste.date} - {waste.reason}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{waste.quantity}</p>
                  <p className="text-sm text-red-600">-₿{waste.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Inventory Management</h1>
        <p className="text-gray-600">ระบบจัดการคลังสินค้า PR/PO/GR และการตัดของเสีย</p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
          <Button
            variant={activeTab === 'overview' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('overview')}
          >
            <Package className="w-4 h-4 mr-2" />
            ภาพรวม
          </Button>
          <Button
            variant={activeTab === 'pr' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('pr')}
          >
            <FileText className="w-4 h-4 mr-2" />
            PR/PO/GR
          </Button>
          <Button
            variant={activeTab === 'waste' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('waste')}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            จัดการของเสีย
          </Button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'pr' && renderPurchaseRequests()}
      {activeTab === 'waste' && renderWasteManagement()}
    </div>
  );
};

export default Inventory;
