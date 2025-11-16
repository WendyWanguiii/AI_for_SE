import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface User {
  id: string
  role: 'farmer' | 'supplier' | 'admin'
  name: string
  phone?: string
  email?: string
  location?: {
    lat: number
    lng: number
    address: string
  }
  farm_size_ha?: number
  created_at: string
  updated_at: string
}

export interface Supplier {
  id: string
  user_id: string
  verified: boolean
  delivery_zones?: any // GeoJSON MultiPolygon
  rating_avg: number
  rating_count: number
  business_name?: string
  business_description?: string
  certifications?: string[]
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  supplier_id: string
  name: string
  category: 'compost' | 'biofertilizer' | 'biopesticide' | 'tool' | 'seed' | 'other'
  description?: string
  price_per_unit: number
  unit: string
  stock_quantity: number
  soil_targets?: {
    ph_range?: [number, number]
    nutrients?: {
      n: number
      p: number
      k: number
    }
    organic_matter_target?: number
  }
  images?: string[]
  active: boolean
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  farmer_id: string
  supplier_id: string
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled'
  products: Array<{
    product_id: string
    quantity: number
    unit_price: number
  }>
  total_estimated: number
  delivery_address?: {
    lat: number
    lng: number
    address: string
    instructions?: string
  }
  delivery_date?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface SoilTest {
  id: string
  farmer_id: string
  ph?: number
  organic_matter?: number
  nitrogen?: number
  phosphorus?: number
  potassium?: number
  test_date: string
  location?: {
    lat: number
    lng: number
    field_name: string
  }
  lab_name?: string
  test_method?: string
  notes?: string
  created_at: string
}

export interface Review {
  id: string
  product_id: string
  farmer_id: string
  order_id?: string
  rating: number
  text?: string
  photo_ids?: string[]
  created_at: string
}

export interface ImpactLog {
  id: string
  farmer_id: string
  product_id: string
  date: string
  metric_type: string
  value: number
  unit?: string
  notes?: string
  created_at: string
}
