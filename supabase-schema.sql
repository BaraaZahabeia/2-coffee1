-- ============================================
-- 2 Coffee - Supabase Database Schema
-- ============================================
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS & PROFILES
-- ============================================

CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  phone TEXT,
  avatar_url TEXT,
  points_balance INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies for profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, points_balance)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name', 0);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- CATEGORIES
-- ============================================

CREATE TABLE categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  icon TEXT NOT NULL,
  "order" INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Categories are viewable by everyone" ON categories
  FOR SELECT USING (is_active = TRUE);

-- Insert default categories
INSERT INTO categories (name, name_en, icon, "order") VALUES
  ('ساخن', 'Hot', 'coffee', 1),
  ('بارد', 'Cold', 'ice-cube', 2),
  ('مختصة', 'Specialty', 'sparkles', 3),
  ('حلويات', 'Pastries', 'cookie', 4),
  ('بدون قهوة', 'Non-Coffee', 'leaf', 5);

-- ============================================
-- PRODUCTS
-- ============================================

CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  description TEXT,
  description_en TEXT,
  price INTEGER NOT NULL, -- Price in halalas (SAR * 100)
  image_url TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  is_best_seller BOOLEAN DEFAULT FALSE,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are viewable by everyone" ON products
  FOR SELECT USING (is_available = TRUE);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_bestseller ON products(is_best_seller);

-- Insert default products (prices in halalas)
INSERT INTO products (name, name_en, description, description_en, price, image_url, category_id, is_best_seller) VALUES
  ('إسبريسو', 'Espresso', 'قهوة إسبريسو نقية وقوية بطعم غني', 'Pure and strong espresso with rich flavor', 1200, 'https://images.unsplash.com/photo-1510591509098-4f14fc6c3b7d?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'ساخن'), TRUE),
  ('كابتشينو', 'Cappuccino', 'إسبريسو مع حليب مبخر ورغوة كريمية', 'Espresso with steamed milk and creamy foam', 1800, 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'ساخن'), TRUE),
  ('لاتيه', 'Latte', 'إسبريسو مع حليب مبخر ناعم', 'Espresso with smooth steamed milk', 1800, 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'ساخن'), FALSE),
  ('فلت وايت', 'Flat White', 'إسبريسو مزدوج مع حليب مخملي', 'Double espresso with velvety milk', 2000, 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'ساخن'), TRUE),
  ('موكا', 'Mocha', 'إسبريسو مع شوكولاتة وحليب', 'Espresso with chocolate and milk', 2200, 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'ساخن'), FALSE),
  ('كولد برو', 'Cold Brew', 'قهوة منقوعة باردة لمدة 18 ساعة', 'Coffee steeped cold for 18 hours', 2000, 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'بارد'), TRUE),
  ('آيس لاتيه', 'Iced Latte', 'إسبريسو مع حليب بارد وثلج', 'Espresso with cold milk and ice', 2000, 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'بارد'), FALSE),
  ('فرابيه', 'Frappé', 'قهوة مثلجة مخفوقة مع حليب', 'Blended iced coffee with milk', 2400, 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'بارد'), TRUE),
  ('في 60', 'V60', 'قهوة مصفاة يدوية بنكهات نقية', 'Hand-poured coffee with pure flavors', 2500, 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'مختصة'), TRUE),
  ('شيمكس', 'Chemex', 'قهوة مصفاة بورق شيمكس الشهير', 'Coffee filtered through signature Chemex paper', 2800, 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'مختصة'), FALSE),
  ('إيروبريس', 'AeroPress', 'قهوة مضغوطة بنكهة مركزة', 'Pressed coffee with concentrated flavor', 2500, 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'مختصة'), FALSE),
  ('كرواسون زبدة', 'Butter Croissant', 'كرواسون طازج بزبدة فرنسية', 'Fresh croissant with French butter', 1500, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'حلويات'), TRUE),
  ('تشيز كيك', 'Cheesecake', 'تشيز كيك كريمي بصلصة توت', 'Creamy cheesecake with berry sauce', 2200, 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'حلويات'), FALSE),
  ('كيك شوكولاتة', 'Chocolate Cake', 'كيك شوكولاتة غني ورطب', 'Rich and moist chocolate cake', 2000, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'حلويات'), TRUE),
  ('شاي ماتشا لاتيه', 'Matcha Latte', 'شاي ماتشا ياباني مع حليب', 'Japanese matcha tea with milk', 2200, 'https://images.unsplash.com/photo-1515823064-d6e0c04616e7?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'بدون قهوة'), FALSE),
  ('شوكولاتة ساخنة', 'Hot Chocolate', 'شوكولاتة بلجيكية غنية', 'Rich Belgian hot chocolate', 2000, 'https://images.unsplash.com/photo-1542990253-0d0f5be5c0c3?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE name = 'بدون قهوة'), TRUE);

-- ============================================
-- ORDERS
-- ============================================

CREATE TYPE order_status AS ENUM ('preparing', 'ready', 'completed', 'cancelled');

CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  status order_status DEFAULT 'preparing',
  total_amount INTEGER NOT NULL, -- In halalas
  notes TEXT,
  estimated_ready_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);

-- ============================================
-- ORDER ITEMS
-- ============================================

CREATE TABLE order_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL, -- Snapshot at time of order
  product_price INTEGER NOT NULL, -- Snapshot at time of order
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own order items" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
    )
  );

CREATE INDEX idx_order_items_order ON order_items(order_id);

-- ============================================
-- FAVORITES
-- ============================================

CREATE TABLE favorites (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own favorites" ON favorites
  FOR ALL USING (auth.uid() = user_id);

CREATE INDEX idx_favorites_user ON favorites(user_id);

-- ============================================
-- POINTS TRANSACTIONS
-- ============================================

CREATE TYPE points_transaction_type AS ENUM ('earned', 'redeemed');

CREATE TABLE points_transactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type points_transaction_type NOT NULL,
  amount INTEGER NOT NULL, -- Positive for earned, negative for redeemed
  description TEXT NOT NULL,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  reward_id UUID, -- Reference to rewards table
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE points_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own points transactions" ON points_transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE INDEX idx_points_transactions_user ON points_transactions(user_id);
CREATE INDEX idx_points_transactions_created ON points_transactions(created_at DESC);

-- ============================================
-- REWARDS
-- ============================================

CREATE TABLE rewards (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  description TEXT,
  description_en TEXT,
  points_cost INTEGER NOT NULL,
  icon TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Rewards are viewable by everyone" ON rewards
  FOR SELECT USING (is_active = TRUE);

-- Insert default rewards
INSERT INTO rewards (name, name_en, description, description_en, points_cost, icon) VALUES
  ('مشروب مجاني', 'Free Drink', 'أي مشروب من اختيارك (حتى 25 ريال)', 'Any drink of your choice (up to 25 SAR)', 10000, 'coffee'),
  ('حلوى مجانية', 'Free Pastry', 'أي قطعة حلوى من القائمة', 'Any pastry from the menu', 15000, 'cookie'),
  ('خصم 50%', '50% Off', 'خصم 50% على طلب كامل (حد أقصى 50 ريال)', '50% off entire order (max 50 SAR)', 20000, 'tag'),
  ('كيس قهوة 250جم', '250g Coffee Bag', 'كيس قهوة مختصة مطحونة أو حبوب', 'Specialty coffee bag ground or whole bean', 30000, 'package');

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Generate order number
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
  new_number TEXT;
BEGIN
  LOOP
    new_number := '2C-' || TO_CHAR(NOW(), 'YYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0');
    IF NOT EXISTS (SELECT 1 FROM orders WHERE order_number = new_number) THEN
      RETURN new_number;
    END IF;
  END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Trigger to set order number
CREATE OR REPLACE FUNCTION set_order_number()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.order_number IS NULL THEN
    NEW.order_number := generate_order_number();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_order_number
  BEFORE INSERT ON orders
  FOR EACH ROW EXECUTE FUNCTION set_order_number();

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- REALTIME PUBLICATION
-- ============================================

ALTER PUBLICATION supabase_realtime ADD TABLE orders;
ALTER PUBLICATION supabase_realtime ADD TABLE order_items;
ALTER PUBLICATION supabase_realtime ADD TABLE profiles;

-- ============================================
-- STORAGE BUCKETS (Run in Storage section)
-- ============================================
-- Create bucket: product-images (public)
-- Create bucket: user-avatars (private)