'use client'

import { useState, useEffect } from 'react'
import { supabase, Product } from '@/lib/supabase'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Link from 'next/link'

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: '',
    search: '',
    maxPrice: '',
    verified: false,
  })

  useEffect(() => {
    let isMounted = true

    const loadProducts = async () => {
      try {
        let query = supabase
          .from('products')
          .select(
            `
            *,
            suppliers (
              id,
              business_name,
              verified,
              rating_avg
            )
          `
          )
          .eq('active', true)

        // Apply filters
        if (filters.category) {
          query = query.eq('category', filters.category)
        }
        if (filters.search) {
          query = query.or(
            `name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`
          )
        }
        if (filters.maxPrice) {
          query = query.lte('price_per_unit', parseFloat(filters.maxPrice))
        }

        const { data, error } = await query.order('created_at', { ascending: false })

        if (error) {
          console.error('Error loading products:', error)
          return
        }

        // Filter verified suppliers client-side (Supabase doesn’t support deep filter)
        let filteredData = data || []
        if (filters.verified) {
          filteredData = filteredData.filter((p) => p.suppliers?.verified)
        }

        if (isMounted) {
          setProducts(filteredData)
        }
      } catch (err) {
        console.error('Error loading products:', err)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadProducts()
    return () => {
      isMounted = false
    }
  }, [filters])

  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'compost', label: 'Compost' },
    { value: 'biofertilizer', label: 'Biofertilizers' },
    { value: 'biopesticide', label: 'Biopesticides' },
    { value: 'tool', label: 'Tools' },
    { value: 'seed', label: 'Seeds' },
    { value: 'other', label: 'Other' },
  ]

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Soil tests</h1>
          <label className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors cursor-pointer">
            💬 📤 Upload New Test
    <input
      type="file"
      accept="image/*"
      className="hidden"
      onChange={async (e) => {
        const file = e.target.files?.[0]
        if (!file) return

        // Convert file to base64
        const reader = new FileReader()
        reader.onloadend = async () => {
          const base64Image = (reader.result as string).split(',')[1]

          // Send to Google Vision API route
          const res = await fetch('/api/vision', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: base64Image }),
          })

          const data = await res.json()
          console.log('Vision API Result:', data)

          if (data.responses) {
            alert('✅ Image analyzed successfully!')
            console.log(data.responses[0].labelAnnotations)
          } else {
            alert('⚠️ Error analyzing image.')
          }
        }

        reader.readAsDataURL(file)
      }}
    />
          </label>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <input
                type="text"
                placeholder="Search products..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Max Price */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
              <input
                type="number"
                placeholder="Max price..."
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Verified Checkbox */}
            <div className="flex items-end">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.verified}
                  onChange={(e) => setFilters({ ...filters, verified: e.target.checked })}
                  className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className="text-sm font-medium text-gray-700">
                  Verified Suppliers Only
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full capitalize">
                    {product.category}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {product.description || 'No description available'}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Price:</span>
                    <span className="font-semibold text-green-600">
                      ${product.price_per_unit}/{product.unit}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Supplier:</span>
                    <span className="font-medium">
                      {product.suppliers?.business_name || 'Unknown'}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Rating:</span>
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-400">★</span>
                      <span>{product.suppliers?.rating_avg?.toFixed(1) || 'N/A'}/5</span>
                      {product.suppliers?.verified && (
                        <span className="text-green-600 text-xs">✓</span>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Stock:</span>
                    <span
                      className={
                        product.stock_quantity > 0 ? 'text-green-600' : 'text-red-600'
                      }
                    >
                      {product.stock_quantity > 0
                        ? `${product.stock_quantity} available`
                        : 'Out of stock'}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Link
                    href={`/dashboard/products/${product.id}`}
                    className="flex-1 bg-green-600 text-white text-center py-2 px-4 rounded-md hover:bg-green-700 transition-colors text-sm font-medium"
                  >
                    View Details
                  </Link>
                  <button
                    disabled={product.stock_quantity === 0}
                    className="flex-1 bg-white border border-green-600 text-green-600 py-2 px-4 rounded-md hover:bg-green-50 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
