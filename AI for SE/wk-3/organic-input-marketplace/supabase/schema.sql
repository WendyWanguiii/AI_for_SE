-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- Create custom types
CREATE TYPE user_role AS ENUM ('farmer', 'supplier', 'admin');
CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'delivered', 'cancelled');
CREATE TYPE product_category AS ENUM ('compost', 'biofertilizer', 'biopesticide', 'tool', 'seed', 'other');

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    role user_role NOT NULL DEFAULT 'farmer',
    name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    location JSONB, -- {lat: number, lng: number, address: string}
    farm_size_ha DECIMAL(10,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Suppliers table
CREATE TABLE public.suppliers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    verified BOOLEAN DEFAULT FALSE,
    delivery_zones JSONB, -- GeoJSON MultiPolygon
    rating_avg DECIMAL(3,2) DEFAULT 0.0,
    rating_count INTEGER DEFAULT 0,
    business_name TEXT,
    business_description TEXT,
    certifications TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products table
CREATE TABLE public.products (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    supplier_id UUID REFERENCES public.suppliers(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    category product_category NOT NULL,
    description TEXT,
    price_per_unit DECIMAL(10,2) NOT NULL,
    unit TEXT NOT NULL, -- kg, liter, bag, etc.
    stock_quantity INTEGER DEFAULT 0,
    soil_targets JSONB, -- {ph_range: [min, max], nutrients: {n, p, k}, organic_matter_target: number}
    images TEXT[], -- Array of image URLs
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders/Requests table
CREATE TABLE public.orders (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    farmer_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    supplier_id UUID REFERENCES public.suppliers(id) ON DELETE CASCADE,
    status order_status DEFAULT 'pending',
    products JSONB NOT NULL, -- [{product_id: uuid, quantity: number, unit_price: number}]
    total_estimated DECIMAL(10,2),
    delivery_address JSONB, -- {lat, lng, address, instructions}
    delivery_date DATE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Soil tests table
CREATE TABLE public.soil_tests (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    farmer_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    ph DECIMAL(3,2),
    organic_matter DECIMAL(5,2), -- percentage
    nitrogen DECIMAL(5,2), -- ppm or mg/kg
    phosphorus DECIMAL(5,2), -- ppm or mg/kg
    potassium DECIMAL(5,2), -- ppm or mg/kg
    test_date DATE NOT NULL,
    location JSONB, -- {lat, lng, field_name}
    lab_name TEXT,
    test_method TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews table
CREATE TABLE public.reviews (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    farmer_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    text TEXT,
    photo_ids TEXT[], -- Array of image URLs
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Impact logs table
CREATE TABLE public.impact_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    farmer_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    metric_type TEXT NOT NULL, -- 'soil_score', 'yield_est', 'organic_matter', etc.
    value DECIMAL(10,2) NOT NULL,
    unit TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Geo indexes for spatial queries
CREATE INDEX idx_suppliers_delivery_zones ON public.suppliers USING GIST (
    ST_GeomFromGeoJSON(delivery_zones::text)
);

CREATE INDEX idx_users_location ON public.users USING GIST (
    ST_Point((location->>'lng')::float, (location->>'lat')::float)
);

-- Row Level Security (RLS) policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.soil_tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.impact_logs ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Suppliers policies
CREATE POLICY "Suppliers are publicly viewable" ON public.suppliers
    FOR SELECT USING (true);

CREATE POLICY "Users can create supplier profile" ON public.suppliers
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Suppliers can update their own profile" ON public.suppliers
    FOR UPDATE USING (auth.uid() = user_id);

-- Products policies
CREATE POLICY "Products are publicly viewable" ON public.products
    FOR SELECT USING (active = true);

CREATE POLICY "Suppliers can manage their products" ON public.products
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.suppliers 
            WHERE suppliers.id = products.supplier_id 
            AND suppliers.user_id = auth.uid()
        )
    );

-- Orders policies
CREATE POLICY "Farmers can view their orders" ON public.orders
    FOR SELECT USING (auth.uid() = farmer_id);

CREATE POLICY "Suppliers can view orders for their products" ON public.orders
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.suppliers 
            WHERE suppliers.id = orders.supplier_id 
            AND suppliers.user_id = auth.uid()
        )
    );

CREATE POLICY "Farmers can create orders" ON public.orders
    FOR INSERT WITH CHECK (auth.uid() = farmer_id);

-- Soil tests policies
CREATE POLICY "Farmers can manage their soil tests" ON public.soil_tests
    FOR ALL USING (auth.uid() = farmer_id);

-- Reviews policies
CREATE POLICY "Reviews are publicly viewable" ON public.reviews
    FOR SELECT USING (true);

CREATE POLICY "Farmers can create reviews for their orders" ON public.reviews
    FOR INSERT WITH CHECK (
        auth.uid() = farmer_id AND
        EXISTS (
            SELECT 1 FROM public.orders 
            WHERE orders.id = reviews.order_id 
            AND orders.farmer_id = auth.uid()
        )
    );

-- Impact logs policies
CREATE POLICY "Farmers can manage their impact logs" ON public.impact_logs
    FOR ALL USING (auth.uid() = farmer_id);

-- Functions for updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_suppliers_updated_at BEFORE UPDATE ON public.suppliers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON public.products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON public.orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to calculate soil health score
CREATE OR REPLACE FUNCTION calculate_soil_health_score(
    ph_value DECIMAL,
    om_value DECIMAL,
    n_value DECIMAL,
    p_value DECIMAL,
    k_value DECIMAL
)
RETURNS DECIMAL AS $$
DECLARE
    ph_score DECIMAL;
    om_score DECIMAL;
    n_score DECIMAL;
    p_score DECIMAL;
    k_score DECIMAL;
    total_score DECIMAL;
BEGIN
    -- pH score (optimal range 6.0-7.0)
    ph_score := CASE 
        WHEN ph_value BETWEEN 6.0 AND 7.0 THEN 100
        WHEN ph_value BETWEEN 5.5 AND 6.0 OR ph_value BETWEEN 7.0 AND 7.5 THEN 80
        WHEN ph_value BETWEEN 5.0 AND 5.5 OR ph_value BETWEEN 7.5 AND 8.0 THEN 60
        ELSE 40
    END;
    
    -- Organic matter score (optimal >3%)
    om_score := CASE 
        WHEN om_value >= 3.0 THEN 100
        WHEN om_value >= 2.0 THEN 80
        WHEN om_value >= 1.0 THEN 60
        ELSE 40
    END;
    
    -- Nutrient scores (simplified - optimal ranges vary by crop)
    n_score := CASE 
        WHEN n_value >= 50 THEN 100
        WHEN n_value >= 30 THEN 80
        WHEN n_value >= 15 THEN 60
        ELSE 40
    END;
    
    p_score := CASE 
        WHEN p_value >= 20 THEN 100
        WHEN p_value >= 15 THEN 80
        WHEN p_value >= 10 THEN 60
        ELSE 40
    END;
    
    k_score := CASE 
        WHEN k_value >= 150 THEN 100
        WHEN k_value >= 100 THEN 80
        WHEN k_value >= 50 THEN 60
        ELSE 40
    END;
    
    -- Weighted average (pH and OM more important)
    total_score := (ph_score * 0.3 + om_score * 0.3 + n_score * 0.15 + p_score * 0.15 + k_score * 0.1);
    
    RETURN ROUND(total_score, 2);
END;
$$ LANGUAGE plpgsql;
