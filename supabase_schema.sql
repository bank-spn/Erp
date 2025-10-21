-- Public Schema for Restaurant ERP System

-- Table: menus (สำหรับ CMS - จัดการเมนูอาหาร)
CREATE TABLE public.menus (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100),
  image_url TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: orders (สำหรับ POS - ระบบขาย)
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number VARCHAR(50) UNIQUE NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  payment_status VARCHAR(50) DEFAULT 'pending',
  payment_method VARCHAR(50),
  cash_received DECIMAL(10, 2),
  change_amount DECIMAL(10, 2),
  order_status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: order_items (สำหรับ POS - รายละเอียดการสั่งซื้อ)
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  menu_id UUID REFERENCES public.menus(id),
  menu_name VARCHAR(255) NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: inventory_items (สำหรับ Inventory - คลังสินค้า)
CREATE TABLE public.inventory_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  current_stock DECIMAL(10, 2) NOT NULL,
  unit VARCHAR(50) NOT NULL,
  min_stock_level DECIMAL(10, 2) DEFAULT 0,
  expiry_date DATE,
  supplier VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: stock_movements (สำหรับ Inventory - การเคลื่อนไหวสต็อก)
CREATE TABLE public.stock_movements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  item_id UUID REFERENCES public.inventory_items(id) ON DELETE CASCADE,
  movement_type VARCHAR(50) NOT NULL, -- 'in', 'out', 'adjustment'
  quantity_change DECIMAL(10, 2) NOT NULL,
  reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: employees (สำหรับ HRM - ทรัพยากรบุคคล)
CREATE TABLE public.employees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  position VARCHAR(100),
  salary DECIMAL(10, 2),
  hire_date DATE,
  contact_number VARCHAR(50),
  email VARCHAR(255) UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: time_logs (สำหรับ HRM - ลงเวลาเข้า-ออก)
CREATE TABLE public.time_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id UUID REFERENCES public.employees(id) ON DELETE CASCADE,
  log_type VARCHAR(50) NOT NULL, -- 'check_in', 'check_out'
  log_time TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: payroll (สำหรับ HRM - ระบบเงินเดือน)
CREATE TABLE public.payroll (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id UUID REFERENCES public.employees(id) ON DELETE CASCADE,
  pay_period_start DATE NOT NULL,
  pay_period_end DATE NOT NULL,
  gross_salary DECIMAL(10, 2) NOT NULL,
  deductions DECIMAL(10, 2) DEFAULT 0,
  net_salary DECIMAL(10, 2) NOT NULL,
  payment_date DATE,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: expenses (สำหรับ Finance - ค่าใช้จ่าย)
CREATE TABLE public.expenses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  description TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100),
  expense_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: audit_logs (สำหรับ CMS - Audit Log)
CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID, -- สามารถเชื่อมกับ auth.users ของ Supabase ได้
  action_type VARCHAR(100) NOT NULL,
  table_name VARCHAR(100) NOT NULL,
  record_id UUID,
  old_value JSONB,
  new_value JSONB,
  ip_address INET,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS) for all tables
ALTER TABLE public.menus ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.time_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payroll ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Policies for 'menus' table
CREATE POLICY "Allow public read access" ON public.menus FOR SELECT USING (TRUE);
CREATE POLICY "Allow authenticated insert access" ON public.menus FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update access" ON public.menus FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete access" ON public.menus FOR DELETE USING (auth.role() = 'authenticated');

-- Policies for 'orders' table
CREATE POLICY "Allow authenticated read access to orders" ON public.orders FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated insert access to orders" ON public.orders FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update access to orders" ON public.orders FOR UPDATE USING (auth.role() = 'authenticated');

-- Policies for 'order_items' table
CREATE POLICY "Allow authenticated read access to order_items" ON public.order_items FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated insert access to order_items" ON public.order_items FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Policies for 'inventory_items' table
CREATE POLICY "Allow authenticated read access to inventory_items" ON public.inventory_items FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated insert access to inventory_items" ON public.inventory_items FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update access to inventory_items" ON public.inventory_items FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete access to inventory_items" ON public.inventory_items FOR DELETE USING (auth.role() = 'authenticated');

-- Policies for 'stock_movements' table
CREATE POLICY "Allow authenticated read access to stock_movements" ON public.stock_movements FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated insert access to stock_movements" ON public.stock_movements FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Policies for 'employees' table
CREATE POLICY "Allow authenticated read access to employees" ON public.employees FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated insert access to employees" ON public.employees FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update access to employees" ON public.employees FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete access to employees" ON public.employees FOR DELETE USING (auth.role() = 'authenticated');

-- Policies for 'time_logs' table
CREATE POLICY "Allow authenticated read access to time_logs" ON public.time_logs FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated insert access to time_logs" ON public.time_logs FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Policies for 'payroll' table
CREATE POLICY "Allow authenticated read access to payroll" ON public.payroll FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated insert access to payroll" ON public.payroll FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update access to payroll" ON public.payroll FOR UPDATE USING (auth.role() = 'authenticated');

-- Policies for 'expenses' table
CREATE POLICY "Allow authenticated read access to expenses" ON public.expenses FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated insert access to expenses" ON public.expenses FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update access to expenses" ON public.expenses FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete access to expenses" ON public.expenses FOR DELETE USING (auth.role() = 'authenticated');

-- Policies for 'audit_logs' table
CREATE POLICY "Allow authenticated read access to audit_logs" ON public.audit_logs FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated insert access to audit_logs" ON public.audit_logs FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Optional: Add a trigger to update 'updated_at' column automatically
CREATE OR REPLACE FUNCTION update_updated_at_column() RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_menus_updated_at BEFORE UPDATE ON public.menus FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_inventory_items_updated_at BEFORE UPDATE ON public.inventory_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_employees_updated_at BEFORE UPDATE ON public.employees FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Optional: Add RLS for admin roles if applicable (more granular control)
-- For example, only 'admin' role can delete menus
-- CREATE POLICY "Allow admin delete access" ON public.menus FOR DELETE USING (auth.uid() IN (SELECT user_id FROM public.user_roles WHERE role = 'admin'));

