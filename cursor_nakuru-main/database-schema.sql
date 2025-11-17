-- Enhanced Supabase Database Schema for Farm Management App
-- Run these commands in your Supabase SQL editor

-- ============================================================================
-- EXTENSIONS
-- ============================================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- For better text search

-- ============================================================================
-- CUSTOM TYPES
-- ============================================================================
CREATE TYPE transaction_status AS ENUM ('completed', 'pending', 'cancelled');
CREATE TYPE worker_status AS ENUM ('active', 'inactive', 'terminated');
CREATE TYPE expense_category AS ENUM ('seeds', 'fertilizer', 'equipment', 'labor', 'utilities', 'maintenance', 'other');

-- ============================================================================
-- TABLES
-- ============================================================================

-- Profiles table with enhanced fields
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT,
    phone TEXT,
    farm_name TEXT,
    farm_location TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Expenses table with categories and notes
CREATE TABLE IF NOT EXISTS public.expenses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    category expense_category DEFAULT 'other',
    quantity DECIMAL(10,2) NOT NULL DEFAULT 1,
    unit TEXT, -- e.g., 'kg', 'liters', 'bags', 'pieces'
    cost DECIMAL(10,2) NOT NULL CHECK (cost >= 0),
    total_cost DECIMAL(10,2) GENERATED ALWAYS AS (quantity * cost) STORED,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    notes TEXT,
    receipt_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Workers table with enhanced tracking
CREATE TABLE IF NOT EXISTS public.workers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    status worker_status DEFAULT 'active',
    wage_amount DECIMAL(10,2) NOT NULL CHECK (wage_amount >= 0),
    wage_type TEXT DEFAULT 'monthly', -- 'hourly', 'daily', 'weekly', 'monthly'
    phone TEXT NOT NULL,
    email TEXT,
    address TEXT,
    hire_date DATE DEFAULT CURRENT_DATE,
    termination_date DATE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT valid_termination_date CHECK (termination_date IS NULL OR termination_date >= hire_date)
);

-- Transactions table with payment tracking
CREATE TABLE IF NOT EXISTS public.transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    buyer_name TEXT NOT NULL,
    buyer_phone TEXT,
    buyer_email TEXT,
    amount DECIMAL(10,2) NOT NULL CHECK (amount >= 0),
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    status transaction_status NOT NULL DEFAULT 'pending',
    payment_method TEXT, -- 'cash', 'bank_transfer', 'mobile_money', 'check'
    invoice_number TEXT UNIQUE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Worker payments tracking table
CREATE TABLE IF NOT EXISTS public.worker_payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    worker_id UUID REFERENCES public.workers(id) ON DELETE CASCADE NOT NULL,
    amount DECIMAL(10,2) NOT NULL CHECK (amount >= 0),
    payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    period_start DATE,
    period_end DATE,
    payment_method TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT valid_payment_period CHECK (period_end IS NULL OR period_start IS NULL OR period_end >= period_start)
);

-- Inventory table for tracking farm supplies
CREATE TABLE IF NOT EXISTS public.inventory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    item_name TEXT NOT NULL,
    category expense_category DEFAULT 'other',
    quantity DECIMAL(10,2) NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    unit TEXT,
    reorder_level DECIMAL(10,2) DEFAULT 0,
    location TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- ROW LEVEL SECURITY
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.worker_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Expenses policies
CREATE POLICY "Users can view own expenses" ON public.expenses
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own expenses" ON public.expenses
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own expenses" ON public.expenses
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own expenses" ON public.expenses
    FOR DELETE USING (auth.uid() = user_id);

-- Workers policies
CREATE POLICY "Users can view own workers" ON public.workers
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own workers" ON public.workers
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own workers" ON public.workers
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own workers" ON public.workers
    FOR DELETE USING (auth.uid() = user_id);

-- Transactions policies
CREATE POLICY "Users can view own transactions" ON public.transactions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions" ON public.transactions
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own transactions" ON public.transactions
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own transactions" ON public.transactions
    FOR DELETE USING (auth.uid() = user_id);

-- Worker payments policies
CREATE POLICY "Users can view own worker payments" ON public.worker_payments
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own worker payments" ON public.worker_payments
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own worker payments" ON public.worker_payments
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own worker payments" ON public.worker_payments
    FOR DELETE USING (auth.uid() = user_id);

-- Inventory policies
CREATE POLICY "Users can view own inventory" ON public.inventory
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own inventory" ON public.inventory
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own inventory" ON public.inventory
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own inventory" ON public.inventory
    FOR DELETE USING (auth.uid() = user_id);

-- ============================================================================
-- INDEXES
-- ============================================================================

-- Profiles indexes
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- Expenses indexes
CREATE INDEX IF NOT EXISTS idx_expenses_user_id ON public.expenses(user_id);
CREATE INDEX IF NOT EXISTS idx_expenses_date ON public.expenses(date DESC);
CREATE INDEX IF NOT EXISTS idx_expenses_category ON public.expenses(category);
CREATE INDEX IF NOT EXISTS idx_expenses_user_date ON public.expenses(user_id, date DESC);

-- Workers indexes
CREATE INDEX IF NOT EXISTS idx_workers_user_id ON public.workers(user_id);
CREATE INDEX IF NOT EXISTS idx_workers_status ON public.workers(status);
CREATE INDEX IF NOT EXISTS idx_workers_name ON public.workers USING gin(name gin_trgm_ops);

-- Transactions indexes
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON public.transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON public.transactions(date DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON public.transactions(status);
CREATE INDEX IF NOT EXISTS idx_transactions_user_date ON public.transactions(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_invoice ON public.transactions(invoice_number);

-- Worker payments indexes
CREATE INDEX IF NOT EXISTS idx_worker_payments_user_id ON public.worker_payments(user_id);
CREATE INDEX IF NOT EXISTS idx_worker_payments_worker_id ON public.worker_payments(worker_id);
CREATE INDEX IF NOT EXISTS idx_worker_payments_date ON public.worker_payments(payment_date DESC);

-- Inventory indexes
CREATE INDEX IF NOT EXISTS idx_inventory_user_id ON public.inventory(user_id);
CREATE INDEX IF NOT EXISTS idx_inventory_category ON public.inventory(category);
CREATE INDEX IF NOT EXISTS idx_inventory_low_stock ON public.inventory(user_id, quantity) 
    WHERE quantity <= reorder_level;

-- ============================================================================
-- FUNCTIONS
-- ============================================================================

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (
        NEW.id, 
        NEW.email, 
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name')
    );
    RETURN NEW;
EXCEPTION
    WHEN unique_violation THEN
        -- Profile already exists, ignore
        RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to get dashboard statistics
CREATE OR REPLACE FUNCTION public.get_dashboard_stats(user_uuid UUID)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_expenses', COALESCE(SUM(e.total_cost), 0),
        'total_income', COALESCE((SELECT SUM(amount) FROM transactions WHERE user_id = user_uuid AND status = 'completed'), 0),
        'active_workers', COALESCE((SELECT COUNT(*) FROM workers WHERE user_id = user_uuid AND status = 'active'), 0),
        'pending_transactions', COALESCE((SELECT COUNT(*) FROM transactions WHERE user_id = user_uuid AND status = 'pending'), 0),
        'low_stock_items', COALESCE((SELECT COUNT(*) FROM inventory WHERE user_id = user_uuid AND quantity <= reorder_level), 0)
    )
    INTO result
    FROM expenses e
    WHERE e.user_id = user_uuid;
    
    RETURN result;
END;
$$;

-- ============================================================================
-- TRIGGERS
-- ============================================================================

-- Trigger to automatically create profile
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Triggers to update updated_at timestamps
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_expenses_updated_at ON public.expenses;
CREATE TRIGGER update_expenses_updated_at
    BEFORE UPDATE ON public.expenses
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_workers_updated_at ON public.workers;
CREATE TRIGGER update_workers_updated_at
    BEFORE UPDATE ON public.workers
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_transactions_updated_at ON public.transactions;
CREATE TRIGGER update_transactions_updated_at
    BEFORE UPDATE ON public.transactions
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_inventory_updated_at ON public.inventory;
CREATE TRIGGER update_inventory_updated_at
    BEFORE UPDATE ON public.inventory
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================================
-- PERMISSIONS
-- ============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON public.profiles TO authenticated;
GRANT ALL ON public.expenses TO authenticated;
GRANT ALL ON public.workers TO authenticated;
GRANT ALL ON public.transactions TO authenticated;
GRANT ALL ON public.worker_payments TO authenticated;
GRANT ALL ON public.inventory TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_dashboard_stats TO authenticated;

-- ============================================================================
-- VIEWS (Optional but useful)
-- ============================================================================

-- View for expense summary by category
CREATE OR REPLACE VIEW public.expense_summary_by_category AS
SELECT 
    user_id,
    category,
    COUNT(*) as item_count,
    SUM(total_cost) as total_cost,
    AVG(total_cost) as avg_cost,
    DATE_TRUNC('month', date) as month
FROM public.expenses
GROUP BY user_id, category, DATE_TRUNC('month', date);

-- View for monthly financial summary
CREATE OR REPLACE VIEW public.monthly_financial_summary AS
WITH monthly_income AS (
    SELECT 
        user_id,
        DATE_TRUNC('month', date) as month,
        SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END) as total_income
    FROM public.transactions
    GROUP BY user_id, DATE_TRUNC('month', date)
),
monthly_expenses AS (
    SELECT 
        user_id,
        DATE_TRUNC('month', date) as month,
        SUM(total_cost) as total_expenses
    FROM public.expenses
    GROUP BY user_id, DATE_TRUNC('month', date)
)
SELECT 
    COALESCE(i.user_id, e.user_id) as user_id,
    COALESCE(i.month, e.month) as month,
    COALESCE(i.total_income, 0) as total_income,
    COALESCE(e.total_expenses, 0) as total_expenses,
    COALESCE(i.total_income, 0) - COALESCE(e.total_expenses, 0) as net_profit
FROM monthly_income i
FULL OUTER JOIN monthly_expenses e 
    ON i.user_id = e.user_id AND i.month = e.month;

-- Grant view permissions
GRANT SELECT ON public.expense_summary_by_category TO authenticated;
GRANT SELECT ON public.monthly_financial_summary TO authenticated;