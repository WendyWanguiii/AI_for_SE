'use client'

import { useState, useRef, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { claudeChatbot, ChatMessage, ChatContext } from '@/lib/claude'
import { supabase, SoilTest } from '@/lib/supabase'

interface ChatbotProps {
  isOpen: boolean
  onClose: () => void
}

export default function Chatbot({ isOpen, onClose }: ChatbotProps) {
  const { user } = useAuth()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [soilTests, setSoilTests] = useState<SoilTest[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen && user) {
      loadFarmerData()
      // Add welcome message
      if (messages.length === 0) {
        setMessages([{
          role: 'assistant',
          content: `Hello ${user.name}! I'm your AI agricultural assistant. I can help you with:\n\n• Analyzing your soil test results\n• Recommending organic inputs for your crops\n• Explaining soil health concepts\n• Providing farming guidance\n\nWhat would you like to know about your soil or crops?`,
          timestamp: new Date()
        }])
      }
    }
  }, [isOpen, user])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadFarmerData = async () => {
    if (!user || user.role !== 'farmer') return

    try {
      const { data } = await supabase
        .from('soil_tests')
        .select('*')
        .eq('farmer_id', user.id)
        .order('test_date', { ascending: false })
        .limit(5)

      if (data) {
        setSoilTests(data)
      }
    } catch (error) {
      console.error('Error loading soil tests:', error)
    }
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading || !user) return

    const userMessage: ChatMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    try {
      const context: ChatContext = {
        farmerId: user.id,
        farmerName: user.name,
        farmerRole: user.role,
        soilTests,
        location: user.location ? {
          lat: user.location.lat,
          lng: user.location.lng
        } : undefined
      }

      const response = await claudeChatbot.getRecommendations(context, inputMessage)

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response.message,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])

      // If there are recommendations, add them as a follow-up message
      if (response.recommendations && response.recommendations.length > 0) {
        const recommendationsText = `\n\n**Recommended Products:**\n\n${response.recommendations.map((rec, index) => 
          `${index + 1}. **${rec.product.name}** (Score: ${rec.score.toFixed(1)}/10)\n   - ${rec.rationale}\n   - Expected: ${rec.expectedImpact}`
        ).join('\n\n')}`

        const recommendationsMessage: ChatMessage = {
          role: 'assistant',
          content: recommendationsText,
          timestamp: new Date()
        }

        setMessages(prev => [...prev, recommendationsMessage])
      }

      // Add next steps if provided
      if (response.nextSteps && response.nextSteps.length > 0) {
        const nextStepsText = `\n\n**Next Steps:**\n${response.nextSteps.map(step => `• ${step}`).join('\n')}`
        
        const nextStepsMessage: ChatMessage = {
          role: 'assistant',
          content: nextStepsText,
          timestamp: new Date()
        }

        setMessages(prev => [...prev, nextStepsMessage])
      }

    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: "I'm sorry, I encountered an error. Please try again or contact support if the issue persists.",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const suggestedQuestions = [
    "What should I apply to my corn field?",
    "Help me understand my soil test results",
    "What compost is best for clay soil?",
    "How can I improve soil organic matter?",
    "What natural pest control options do I have?"
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-xl">🤖</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">AI Agricultural Assistant</h3>
              <p className="text-sm text-gray-500">Powered by Claude AI</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.role === 'user'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <div className="whitespace-pre-wrap text-sm">
                  {message.content}
                </div>
                <div className={`text-xs mt-1 ${
                  message.role === 'user' ? 'text-green-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                  <span className="text-sm">Thinking...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions */}
        {messages.length === 1 && (
          <div className="p-4 border-t bg-gray-50">
            <p className="text-sm text-gray-600 mb-2">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputMessage(question)}
                  className="text-xs bg-white border border-gray-200 rounded-full px-3 py-1 hover:bg-gray-50 transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t">
          <div className="flex space-x-2">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about your soil, crops, or organic inputs..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={2}
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
