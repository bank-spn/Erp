import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Minus, 
  ShoppingCart, 
  CreditCard, 
  Banknote, 
  Trash2, 
  Search,
  Clock,
  User,
  Receipt,
  Calculator,
  Edit,
  Check,
  X
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { useMenus, useOrders } from '../hooks/useSupabase';

const POS = () => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentShift, setCurrentShift] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [receivedAmount, setReceivedAmount] = useState('');
  const [isEditingPrice, setIsEditingPrice] = useState(null);
  const [editPrice, setEditPrice] = useState('');

  // Sample menu data with images
  const menuItems = [
    {
      id: 1,
      name: 'ข้าวผัดกุ้ง',
      price: 120,
      category: 'main',
      image: '/api/placeholder/150/150',
      description: 'ข้าวผัดกุ้งสด พร้อมผักสด'
    },
    {
      id: 2,
      name: 'ต้มยำกุ้ง',
      price: 150,
      category: 'soup',
      image: '/api/placeholder/150/150',
      description: 'ต้มยำกุ้งน้ำใส รสจัดจ้าน'
    },
    {
      id: 3,
      name: 'ผัดไทย',
      price: 80,
      category: 'main',
      image: '/api/placeholder/150/150',
      description: 'ผัดไทยกุ้งสด รสชาติต้นตำรับ'
    },
    {
      id: 4,
      name: 'น้ำส้ม',
      price: 30,
      category: 'drink',
      image: '/api/placeholder/150/150',
      description: 'น้ำส้มคั้นสด 100%'
    },
    {
      id: 5,
      name: 'ไอศกรีมวานิลลา',
      price: 45,
      category: 'dessert',
      image: '/api/placeholder/150/150',
      description: 'ไอศกรีมวานิลลาเข้มข้น'
    },
    {
      id: 6,
      name: 'แกงเขียวหวานไก่',
      price: 130,
      category: 'curry',
      image: '/api/placeholder/150/150',
      description: 'แกงเขียวหวานไก่ รสชาติเข้มข้น'
    }
  ];

  const categories = [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'main', name: 'จานหลัก' },
    { id: 'soup', name: 'ซุป' },
    { id: 'curry', name: 'แกง' },
    { id: 'drink', name: 'เครื่องดื่ม' },
    { id: 'dessert', name: 'ของหวาน' }
  ];

  // Initialize shift
  useEffect(() => {
    if (!currentShift) {
      setCurrentShift({
        id: 1,
        cashier: 'สมหญิง ใจดี',
        startTime: new Date(),
        startingCash: 5000,
        currentCash: 5000
      });
    }
  }, [currentShift]);

  // Filter menu items
  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Add item to cart
  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // Update quantity
  const updateQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
      }
      return item;
    }).filter(Boolean));
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Update item price
  const updatePrice = (id, newPrice) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, price: parseFloat(newPrice) || item.price } : item
    ));
    setIsEditingPrice(null);
    setEditPrice('');
  };

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.07; // 7% VAT
  const total = subtotal + tax;

  // Process payment
  const processPayment = () => {
    if (paymentMethod === 'cash') {
      const received = parseFloat(receivedAmount);
      if (received < total) {
        alert('จำนวนเงินที่รับไม่เพียงพอ');
        return;
      }
    }

    // Simulate payment processing
    const orderNumber = `ORD${Date.now()}`;
    alert(`การชำระเงินสำเร็จ!\nหมายเลขออเดอร์: ${orderNumber}\nยอดรวม: ₿${total.toFixed(2)}`);
    
    // Reset cart and payment
    setCart([]);
    setShowPayment(false);
    setReceivedAmount('');
    
    // Update shift cash
    if (paymentMethod === 'cash' && currentShift) {
      setCurrentShift({
        ...currentShift,
        currentCash: currentShift.currentCash + total
      });
    }
  };

  const change = paymentMethod === 'cash' ? Math.max(0, parseFloat(receivedAmount) - total) : 0;

  return (
    <div className="flex h-full">
      {/* Left Panel - Menu Items */}
      <div className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">POS System</h1>
              <p className="text-gray-600">ระบบขายหน้าร้าน - เปิดบิลได้ใน 3 คลิก</p>
            </div>
            {currentShift && (
              <div className="text-right">
                <p className="text-sm text-gray-500">กะปัจจุบัน</p>
                <p className="font-medium">{currentShift.cashier}</p>
                <p className="text-sm text-gray-500">
                  เงินสดในลิ้นชัก: ₿{currentShift.currentCash.toLocaleString()}
                </p>
              </div>
            )}
          </div>

          {/* Search and Category Filter */}
          <div className="flex space-x-4 mb-4">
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
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map(item => (
            <Card 
              key={item.id} 
              className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              onClick={() => addToCart(item)}
            >
              <CardContent className="p-4">
                <div className="aspect-square bg-gray-200 rounded-lg mb-3 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">รูปภาพ</span>
                </div>
                <h3 className="font-medium text-gray-800 mb-1">{item.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-orange-600">₿{item.price}</span>
                  <Button size="sm" className="w-8 h-8 p-0">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Right Panel - Cart */}
      <div className="w-96 bg-gray-50 border-l border-gray-200 flex flex-col">
        {/* Cart Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">รายการสั่งซื้อ</h2>
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-600">{cart.length} รายการ</span>
            </div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <ShoppingCart className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>ไม่มีรายการในตะกร้า</p>
              <p className="text-sm">เลือกเมนูเพื่อเริ่มสั่งซื้อ</p>
            </div>
          ) : (
            cart.map(item => (
              <Card key={item.id} className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-800">{item.name}</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 p-0"
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 p-0"
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {isEditingPrice === item.id ? (
                      <div className="flex items-center space-x-1">
                        <Input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className="w-16 h-8 text-sm"
                          placeholder={item.price.toString()}
                        />
                        <Button
                          size="sm"
                          onClick={() => updatePrice(item.id, editPrice)}
                          className="w-6 h-6 p-0"
                        >
                          <Check className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setIsEditingPrice(null);
                            setEditPrice('');
                          }}
                          className="w-6 h-6 p-0"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1">
                        <span className="font-medium">₿{(item.price * item.quantity).toFixed(2)}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setIsEditingPrice(item.id);
                            setEditPrice(item.price.toString());
                          }}
                          className="w-6 h-6 p-0 text-gray-400 hover:text-gray-600"
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="border-t border-gray-200 p-4 space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>ยอดรวม</span>
                <span>₿{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>ภาษี (7%)</span>
                <span>₿{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-2">
                <span>รวมทั้งสิ้น</span>
                <span className="text-orange-600">₿{total.toFixed(2)}</span>
              </div>
            </div>

            {!showPayment ? (
              <Button 
                className="w-full bg-orange-500 hover:bg-orange-600"
                onClick={() => setShowPayment(true)}
              >
                <CreditCard className="w-4 h-4 mr-2" />
                ชำระเงิน
              </Button>
            ) : (
              <div className="space-y-3">
                {/* Payment Method Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">วิธีการชำระเงิน</label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant={paymentMethod === 'cash' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setPaymentMethod('cash')}
                    >
                      <Banknote className="w-4 h-4 mr-1" />
                      เงินสด
                    </Button>
                    <Button
                      variant={paymentMethod === 'card' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setPaymentMethod('card')}
                    >
                      <CreditCard className="w-4 h-4 mr-1" />
                      บัตร
                    </Button>
                  </div>
                </div>

                {/* Cash Payment Input */}
                {paymentMethod === 'cash' && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium">จำนวนเงินที่รับ</label>
                    <Input
                      type="number"
                      value={receivedAmount}
                      onChange={(e) => setReceivedAmount(e.target.value)}
                      placeholder="0.00"
                    />
                    {receivedAmount && (
                      <div className="text-sm">
                        <div className="flex justify-between">
                          <span>เงินทอน:</span>
                          <span className="font-medium">₿{change.toFixed(2)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Payment Buttons */}
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowPayment(false)}
                  >
                    ยกเลิก
                  </Button>
                  <Button
                    className="flex-1 bg-green-500 hover:bg-green-600"
                    onClick={processPayment}
                    disabled={paymentMethod === 'cash' && (!receivedAmount || parseFloat(receivedAmount) < total)}
                  >
                    <Receipt className="w-4 h-4 mr-2" />
                    ชำระ
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default POS;
