'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function HomePage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-green-600">🌱 Organic Input Marketplace</h1>
            </div>
            <div className="flex space-x-4">
              <Link
                href="/login"
                className="bg-white text-green-600 border border-green-600 px-4 py-2 rounded-md hover:bg-green-50 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Connecting Farmers with
              <span className="text-green-600"> Organic Inputs</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Discover verified suppliers of compost, biofertilizers, natural pest control, 
              and regenerative tools. AI-powered recommendations help you find the perfect 
              inputs for your soil and crops.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Start as a Farmer
              </Link>
              <Link
                href="/signup"
                className="bg-white text-green-600 border-2 border-green-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-50 transition-colors"
              >
                Join as a Supplier
              </Link>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Land ReGen Hackathon MVP
              </h2>
              <p className="text-lg text-gray-600">
                Built in 5 days to demonstrate the future of sustainable agriculture
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">AI Input Match Engine</h3>
                <p className="text-gray-600">
                  Get personalized recommendations based on soil tests, crop plans, 
                  and even soil photos using advanced AI analysis.
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Impact Tracking</h3>
                <p className="text-gray-600">
                  Monitor soil health improvements and yield estimates over time 
                  with detailed analytics and visualizations.
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌍</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Verified Suppliers</h3>
                <p className="text-gray-600">
                  Connect with certified organic suppliers in your delivery zone 
                  with transparent reviews and ratings.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Section */}
        <div className="bg-green-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Try the Demo
              </h2>
              <p className="text-lg text-gray-600">
                Experience the platform with our seeded data
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3">For Farmers</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Upload soil tests or photos for AI analysis</li>
                  <li>• Browse 25+ verified organic products</li>
                  <li>• Get personalized recommendations</li>
                  <li>• Track soil health improvements</li>
                  <li>• Chat with AI assistant for guidance</li>
                </ul>
                <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
                  <strong>Demo Account:</strong> john.smith@example.com / password123
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3">For Suppliers</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• List and manage your products</li>
                  <li>• Set delivery zones on interactive maps</li>
                  <li>• Receive and manage order requests</li>
                  <li>• Build reputation through reviews</li>
                  <li>• Access pricing forecast insights</li>
                </ul>
                <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
                  <strong>Demo Account:</strong> contact@greenearthcompost.com / password123
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Built with Modern Technology
              </h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-2xl font-bold text-green-600 mb-2">Next.js</div>
                <div className="text-sm text-gray-600">React Framework</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600 mb-2">Supabase</div>
                <div className="text-sm text-gray-600">Backend & Database</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600 mb-2">Claude.ai</div>
                <div className="text-sm text-gray-600">AI Recommendations</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600 mb-2">PostGIS</div>
                <div className="text-sm text-gray-600">Geospatial Data</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-xl font-bold mb-4">Organic Input Marketplace</h3>
            <p className="text-gray-400 mb-4">
              Land ReGen Hackathon 2024 - Building the future of sustainable agriculture
            </p>
            <p className="text-sm text-gray-500">
              This is a demonstration MVP built in 5 days for the hackathon
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
