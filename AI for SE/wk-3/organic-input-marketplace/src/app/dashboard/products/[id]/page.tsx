'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { supabase, Product } from '@/lib/supabase'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { claudeChatbot } from '@/lib/claude'

export default function ProductDetailPage() {
  const params = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [explanation, setExplanation] = useState('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (params.id) {
      loadProduct()
    }
  }, [params.id])

  const loadProduct = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          suppliers (
            id,
            business_name,
            verified,
            rating_avg,
            rating_count,
            business_description,
            certifications
          )
        `)
        .eq('id', params.id)
        .single()

      if (error) {
        console.error('Error loading product:', error)
      } else if (data) {
        setProduct(data)
        // Get AI explanation
        generateExplanation(data)
      }
    } catch (error) {
      console.error('Error loading product:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateExplanation = async (product: Product) => {
    try {
      const explanation = await claudeChatbot.generateProductExplanation(product)
      setExplanation(explanation)
    } catch (error) {
      console.error('Error generating explanation:', error)
    }
  }

  const handleRequestQuote = async () => {
    if (!product) return
    
    try {
      // Create order request
      const { data, error } = await supabase
        .from('orders')
        .insert({
          farmer_id: '550e8400-e29b-41d4-a716-446655440001', // Demo farmer ID
          supplier_id: product.supplier_id,
          products: [{
            product_id: product.id,
            quantity: quantity,
            unit_price: product.price_per_unit
          }],
          total_estimated: product.price_per_unit * quantity,
          status: 'pending'
        })

      if (error) {
        console.error('Error creating order:', error)
        alert('Error creating order request. Please try again.')
      } else {
        alert('Quote request sent successfully!')
      }
    } catch (error) {
      console.error('Error creating order:', error)
      alert('Error creating order request. Please try again.')
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
        </div>
      </DashboardLayout>
    )
  }

  if (!product) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-500">The product you're looking for doesn't exist or has been removed.</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Breadcrumb */}
        <nav className="text-sm">
          <Link href="/dashboard/products" className="text-green-600 hover:text-green-700">
            ← Back to Products
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium capitalize">
                  {product.category}
                </span>
              </div>
              
              <p className="text-lg text-gray-600 mb-6">
                {product.description || 'No description available'}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Pricing</h3>
                  <p className="text-2xl font-bold text-green-600">
                    ${product.price_per_unit}/{product.unit}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Availability</h3>
                  <p className={`text-lg font-medium ${
                    product.stock_quantity > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {product.stock_quantity > 0 ? `${product.stock_quantity} available` : 'Out of stock'}
                  </p>
                </div>
              </div>

              {/* Soil Targets */}
              {product.soil_targets && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Soil Compatibility</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    {product.soil_targets.ph_range && (
                      <div className="mb-2">
                        <span className="font-medium">pH Range:</span> {product.soil_targets.ph_range[0]} - {product.soil_targets.ph_range[1]}
                      </div>
                    )}
                    {product.soil_targets.nutrients && (
                      <div className="mb-2">
                        <span className="font-medium">Nutrients:</span> 
                        N: {product.soil_targets.nutrients.n}%, 
                        P: {product.soil_targets.nutrients.p}%, 
                        K: {product.soil_targets.nutrients.k}%
                      </div>
                    )}
                    {product.soil_targets.organic_matter_target && (
                      <div>
                        <span className="font-medium">Organic Matter Target:</span> {product.soil_targets.organic_matter_target}%
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* AI Explanation */}
              {explanation && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">AI Product Analysis</h3>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600">🤖</span>
                      </div>
                      <div className="text-sm text-gray-700 whitespace-pre-wrap">
                        {explanation}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Panel */}
          <div className="space-y-6">
            {/* Order Form */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Request Quote</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Unit Price:</span>
                    <span>${product.price_per_unit}/{product.unit}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Quantity:</span>
                    <span>{quantity} {product.unit}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold">
                      <span>Estimated Total:</span>
                      <span>${(product.price_per_unit * quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={handleRequestQuote}
                  disabled={product.stock_quantity === 0}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                >
                  {product.stock_quantity === 0 ? 'Out of Stock' : 'Request Quote'}
                </button>
              </div>
            </div>

            {/* Supplier Info */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Supplier Information</h3>
              
              <div className="space-y-3">
                <div>
                  <span className="font-medium text-gray-900">{product.suppliers?.business_name || 'Unknown Supplier'}</span>
                  {product.suppliers?.verified && (
                    <span className="ml-2 text-green-600 text-sm">✓ Verified</span>
                  )}
                </div>
                
                {product.suppliers?.business_description && (
                  <p className="text-sm text-gray-600">
                    {product.suppliers.business_description}
                  </p>
                )}
                
                <div className="flex items-center space-x-2">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm">
                    {product.suppliers?.rating_avg?.toFixed(1) || 'N/A'}/5 
                    ({product.suppliers?.rating_count || 0} reviews)
                  </span>
                </div>
                
                {product.suppliers?.certifications && product.suppliers.certifications.length > 0 && (
                  <div>
                    <span className="text-sm font-medium text-gray-700">Certifications:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {product.suppliers.certifications.map((cert, index) => (
                        <span key={index} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
