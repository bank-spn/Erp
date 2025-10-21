import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

// Hook สำหรับจัดการเมนูอาหาร
export const useMenus = () => {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMenus = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('menus')
        .select('*')
        .eq('is_available', true)
        .order('name');
      
      if (error) throw error;
      setMenus(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addMenu = async (menuData) => {
    try {
      const { data, error } = await supabase
        .from('menus')
        .insert([menuData])
        .select();
      
      if (error) throw error;
      await fetchMenus(); // Refresh list
      return data[0];
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateMenu = async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('menus')
        .update(updates)
        .eq('id', id)
        .select();
      
      if (error) throw error;
      await fetchMenus(); // Refresh list
      return data[0];
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteMenu = async (id) => {
    try {
      const { error } = await supabase
        .from('menus')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      await fetchMenus(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  return {
    menus,
    loading,
    error,
    fetchMenus,
    addMenu,
    updateMenu,
    deleteMenu
  };
};

// Hook สำหรับจัดการออเดอร์
export const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (
            *,
            menus (name, price)
          )
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setOrders(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async (orderData, orderItems) => {
    try {
      // สร้างออเดอร์
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert([orderData])
        .select();
      
      if (orderError) throw orderError;

      // เพิ่มรายการสินค้าในออเดอร์
      const itemsWithOrderId = orderItems.map(item => ({
        ...item,
        order_id: order[0].id
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(itemsWithOrderId);
      
      if (itemsError) throw itemsError;

      await fetchOrders(); // Refresh list
      return order[0];
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .update({ order_status: status })
        .eq('id', id)
        .select();
      
      if (error) throw error;
      await fetchOrders(); // Refresh list
      return data[0];
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return {
    orders,
    loading,
    error,
    fetchOrders,
    createOrder,
    updateOrderStatus
  };
};

// Hook สำหรับจัดการสต็อกสินค้า
export const useInventory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('inventory_items')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setItems(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addInventoryItem = async (itemData) => {
    try {
      const { data, error } = await supabase
        .from('inventory_items')
        .insert([itemData])
        .select();
      
      if (error) throw error;
      await fetchInventory(); // Refresh list
      return data[0];
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateStock = async (id, newStock, reason = 'Manual adjustment') => {
    try {
      // อัปเดตสต็อก
      const { data, error } = await supabase
        .from('inventory_items')
        .update({ current_stock: newStock })
        .eq('id', id)
        .select();
      
      if (error) throw error;

      // บันทึกการเคลื่อนไหวสต็อก
      const currentItem = items.find(item => item.id === id);
      if (currentItem) {
        const quantityChange = newStock - currentItem.current_stock;
        await supabase
          .from('stock_movements')
          .insert([{
            item_id: id,
            movement_type: quantityChange > 0 ? 'in' : 'out',
            quantity_change: Math.abs(quantityChange),
            reason
          }]);
      }

      await fetchInventory(); // Refresh list
      return data[0];
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  return {
    items,
    loading,
    error,
    fetchInventory,
    addInventoryItem,
    updateStock
  };
};

// Hook สำหรับจัดการพนักงาน
export const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('employees')
        .select('*')
        .order('first_name');
      
      if (error) throw error;
      setEmployees(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addEmployee = async (employeeData) => {
    try {
      const { data, error } = await supabase
        .from('employees')
        .insert([employeeData])
        .select();
      
      if (error) throw error;
      await fetchEmployees(); // Refresh list
      return data[0];
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const checkIn = async (employeeId) => {
    try {
      const { data, error } = await supabase
        .from('time_logs')
        .insert([{
          employee_id: employeeId,
          log_type: 'check_in'
        }])
        .select();
      
      if (error) throw error;
      return data[0];
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const checkOut = async (employeeId) => {
    try {
      const { data, error } = await supabase
        .from('time_logs')
        .insert([{
          employee_id: employeeId,
          log_type: 'check_out'
        }])
        .select();
      
      if (error) throw error;
      return data[0];
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return {
    employees,
    loading,
    error,
    fetchEmployees,
    addEmployee,
    checkIn,
    checkOut
  };
};

// Hook สำหรับจัดการค่าใช้จ่าย
export const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('expense_date', { ascending: false });
      
      if (error) throw error;
      setExpenses(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addExpense = async (expenseData) => {
    try {
      const { data, error } = await supabase
        .from('expenses')
        .insert([expenseData])
        .select();
      
      if (error) throw error;
      await fetchExpenses(); // Refresh list
      return data[0];
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return {
    expenses,
    loading,
    error,
    fetchExpenses,
    addExpense
  };
};

// Hook สำหรับ Audit Log
export const useAuditLog = async (action, tableName, recordId, oldValue, newValue) => {
  try {
    const { data, error } = await supabase
      .from('audit_logs')
      .insert([{
        action_type: action,
        table_name: tableName,
        record_id: recordId,
        old_value: oldValue,
        new_value: newValue,
        ip_address: null // จะต้องได้รับจาก client หรือ server
      }])
      .select();
    
    if (error) throw error;
    return data[0];
  } catch (err) {
    console.error('Audit log error:', err.message);
    throw err;
  }
};
