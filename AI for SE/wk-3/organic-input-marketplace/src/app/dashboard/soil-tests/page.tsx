'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase, SoilTest } from '@/lib/supabase'
import { claudeChatbot } from '@/lib/claude'
import DashboardLayout from '@/components/layout/DashboardLayout'

export default function SoilTestsPage() {
  const { user } = useAuth()
  const [soilTests, setSoilTests] = useState<SoilTest[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTest, setSelectedTest] = useState<SoilTest | null>(null)
  const [analysis, setAnalysis] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  useEffect(() => {
    if (user) {
      loadSoilTests()
    }
  }, [user])

  const loadSoilTests = async () => {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('soil_tests')
        .select('*')
        .eq('farmer_id', user.id)
        .order('test_date', { ascending: false })

      if (error) {
        console.error('Error loading soil tests:', error)
      } else if (data) {
        setSoilTests(data)
      }
    } catch (error) {
      console.error('Error loading soil tests:', error)
    } finally {
      setLoading(false)
    }
  }

  const analyzeSoilTest = async (test: SoilTest) => {
    setIsAnalyzing(true)
    try {
      const analysisResult = await claudeChatbot.generateSoilHealthSummary(test)
      setAnalysis(analysisResult)
    } catch (error) {
      console.error('Error analyzing soil test:', error)
      setAnalysis('Unable to analyze soil test at this time.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const calculateSoilHealthScore = (test: SoilTest) => {
    // Simple soil health score calculation
    let score = 0
    let factors = 0

    if (test.ph) {
      const phScore = test.ph >= 6.0 && test.ph <= 7.0 ? 100 : 
                     test.ph >= 5.5 && test.ph <= 7.5 ? 80 : 
                     test.ph >= 5.0 && test.ph <= 8.0 ? 60 : 40
      score += phScore
      factors++
    }

    if (test.organic_matter) {
      const omScore = test.organic_matter >= 3.0 ? 100 :
                     test.organic_matter >= 2.0 ? 80 :
                     test.organic_matter >= 1.0 ? 60 : 40
      score += omScore
      factors++
    }

    if (test.nitrogen) {
      const nScore = test.nitrogen >= 50 ? 100 :
                    test.nitrogen >= 30 ? 80 :
                    test.nitrogen >= 15 ? 60 : 40
      score += nScore
      factors++
    }

    if (test.phosphorus) {
      const pScore = test.phosphorus >= 20 ? 100 :
                    test.phosphorus >= 15 ? 80 :
                    test.phosphorus >= 10 ? 60 : 40
      score += pScore
      factors++
    }

    if (test.potassium) {
      const kScore = test.potassium >= 150 ? 100 :
                    test.potassium >= 100 ? 80 :
                    test.potassium >= 50 ? 60 : 40
      score += kScore
      factors++
    }

    return factors > 0 ? Math.round(score / factors) : 0
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    if (score >= 40) return 'text-orange-600 bg-orange-100'
    return 'text-red-600 bg-red-100'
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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Soil Tests</h1>
          <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors">
            + Upload New Test
          </button>
        </div>

        {/* Soil Tests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {soilTests.map((test) => {
            const score = calculateSoilHealthScore(test)
            return (
              <div key={test.id} className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {test.location?.field_name || 'Field Test'}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-sm font-medium ${getScoreColor(score)}`}>
                    {score}/100
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Test Date:</span>
                    <span>{new Date(test.test_date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Lab:</span>
                    <span>{test.lab_name || 'Unknown'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">pH:</span>
                    <span className="font-medium">{test.ph || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Organic Matter:</span>
                    <span className="font-medium">{test.organic_matter || 'N/A'}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Nitrogen:</span>
                    <span className="font-medium">{test.nitrogen || 'N/A'} ppm</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Phosphorus:</span>
                    <span className="font-medium">{test.phosphorus || 'N/A'} ppm</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Potassium:</span>
                    <span className="font-medium">{test.potassium || 'N/A'} ppm</span>
                  </div>
                </div>
                
                <button
                  onClick={() => {
                    setSelectedTest(test)
                    analyzeSoilTest(test)
                  }}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  🤖 Get AI Analysis
                </button>
              </div>
            )
          })}
        </div>

        {soilTests.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🧪</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No soil tests found</h3>
            <p className="text-gray-500 mb-4">Upload your first soil test to get AI-powered recommendations</p>
            <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors">
              Upload Soil Test
            </button>
          </div>
        )}

        {/* AI Analysis Modal */}
        {selectedTest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">
                    AI Soil Analysis
                  </h2>
                  <button
                    onClick={() => setSelectedTest(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {selectedTest.location?.field_name || 'Field Test'} - {new Date(selectedTest.test_date).toLocaleDateString()}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="font-semibold text-gray-900">pH</div>
                      <div className="text-lg">{selectedTest.ph || 'N/A'}</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="font-semibold text-gray-900">Organic Matter</div>
                      <div className="text-lg">{selectedTest.organic_matter || 'N/A'}%</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="font-semibold text-gray-900">Nitrogen</div>
                      <div className="text-lg">{selectedTest.nitrogen || 'N/A'}</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="font-semibold text-gray-900">Phosphorus</div>
                      <div className="text-lg">{selectedTest.phosphorus || 'N/A'}</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="font-semibold text-gray-900">Potassium</div>
                      <div className="text-lg">{selectedTest.potassium || 'N/A'}</div>
                    </div>
                  </div>
                </div>

                {isAnalyzing ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-3 text-gray-600">Analyzing soil test...</span>
                  </div>
                ) : (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600">🤖</span>
                      </div>
                      <div className="text-sm text-gray-700 whitespace-pre-wrap">
                        {analysis || 'Click "Get AI Analysis" to generate insights about your soil health.'}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
