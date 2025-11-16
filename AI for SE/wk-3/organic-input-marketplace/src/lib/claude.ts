import Anthropic from '@anthropic-ai/sdk'
import { supabase, Product, SoilTest } from './supabase'
import { matchEngine, RecommendationInput } from './matchEngine'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface ChatContext {
  farmerId: string
  farmerName: string
  farmerRole: string
  soilTests?: SoilTest[]
  recentOrders?: any[]
  location?: {
    lat: number
    lng: number
  }
}

export class ClaudeChatbot {
  private static instance: ClaudeChatbot
  private systemPrompt: string

  static getInstance(): ClaudeChatbot {
    if (!ClaudeChatbot.instance) {
      ClaudeChatbot.instance = new ClaudeChatbot()
    }
    return ClaudeChatbot.instance
  }

  constructor() {
    this.systemPrompt = `You are a helpful agricultural assistant for the Organic Input Marketplace. You help farmers find the right organic inputs for their soil and crops.

Your capabilities:
- Analyze soil test results and recommend appropriate products
- Help interpret soil photos and suggest improvements
- Provide guidance on organic farming practices
- Explain product benefits and application methods
- Help with crop planning and soil health

When making recommendations, always:
1. Consider the farmer's specific soil conditions
2. Explain why each product is recommended
3. Provide practical application advice
4. Suggest timing and quantities when appropriate
5. Mention any precautions or considerations

Be conversational, friendly, and educational. Use simple language that farmers can easily understand. Always prioritize soil health and sustainable practices.`
  }

  async getRecommendations(context: ChatContext, message: string): Promise<{
    message: string
    recommendations?: any[]
    nextSteps?: string[]
  }> {
    try {
      // First, try to extract structured data from the message
      const structuredInput = await this.parseUserInput(message, context)
      
      // Get AI recommendations using the match engine
      let recommendations: any[] = []
      if (structuredInput) {
        recommendations = await matchEngine.getRecommendations(structuredInput)
      }

      // Generate a conversational response
      const response = await anthropic.messages.create({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 1000,
        temperature: 0.7,
        system: this.systemPrompt + this.getContextPrompt(context, recommendations),
        messages: [
          {
            role: 'user',
            content: message
          }
        ]
      })

      const assistantMessage = response.content[0].type === 'text' ? response.content[0].text : ''

      return {
        message: assistantMessage,
        recommendations: recommendations.slice(0, 3), // Top 3 recommendations
        nextSteps: this.generateNextSteps(recommendations, context)
      }
    } catch (error) {
      console.error('Error getting Claude recommendations:', error)
      return {
        message: "I'm sorry, I'm having trouble processing your request right now. Please try again or contact support if the issue persists.",
        recommendations: [],
        nextSteps: ['Try rephrasing your question', 'Check your soil test data', 'Contact support']
      }
    }
  }

  private getContextPrompt(context: ChatContext, recommendations: any[]): string {
    let contextInfo = `\n\nCurrent farmer context:
- Name: ${context.farmerName}
- Role: ${context.farmerRole}`

    if (context.soilTests && context.soilTests.length > 0) {
      const latestTest = context.soilTests[0]
      contextInfo += `\n- Latest soil test (${latestTest.test_date}):
  * pH: ${latestTest.ph || 'N/A'}
  * Organic matter: ${latestTest.organic_matter || 'N/A'}%
  * Nitrogen: ${latestTest.nitrogen || 'N/A'} ppm
  * Phosphorus: ${latestTest.phosphorus || 'N/A'} ppm
  * Potassium: ${latestTest.potassium || 'N/A'} ppm`
    }

    if (context.location) {
      contextInfo += `\n- Location: ${context.location.lat}, ${context.location.lng}`
    }

    if (recommendations.length > 0) {
      contextInfo += `\n\nTop product recommendations based on analysis:`
      recommendations.forEach((rec, index) => {
        contextInfo += `\n${index + 1}. ${rec.product.name} (${rec.product.category}) - Score: ${rec.score.toFixed(1)}/10`
        contextInfo += `\n   Rationale: ${rec.rationale}`
        contextInfo += `\n   Expected impact: ${rec.expectedImpact}`
      })
    }

    return contextInfo
  }

  private async parseUserInput(message: string, context: ChatContext): Promise<RecommendationInput | null> {
    const lowerMessage = message.toLowerCase()

    // Extract crop type mentions
    const cropTypes = ['corn', 'maize', 'wheat', 'soybeans', 'tomatoes', 'lettuce', 'carrots', 'potatoes', 'beans', 'peas']
    const mentionedCrop = cropTypes.find(crop => lowerMessage.includes(crop))

    // Extract budget mentions
    const budgetMatch = message.match(/\$(\d+)/)
    const budget = budgetMatch ? parseInt(budgetMatch[1]) : undefined

    // Check if they're asking about soil photo analysis
    const hasPhotoMention = lowerMessage.includes('photo') || lowerMessage.includes('picture') || lowerMessage.includes('image')

    const input: RecommendationInput = {}

    if (context.soilTests && context.soilTests.length > 0) {
      input.soilTestId = context.soilTests[0].id
    }

    if (mentionedCrop) {
      input.cropType = mentionedCrop
    }

    if (budget) {
      input.budget = budget
    }

    if (context.location) {
      input.location = context.location
    }

    // Only return input if we have meaningful data
    if (input.soilTestId || input.cropType || input.budget || hasPhotoMention) {
      return input
    }

    return null
  }

  private generateNextSteps(recommendations: any[], context: ChatContext): string[] {
    const steps: string[] = []

    if (recommendations.length === 0) {
      steps.push('Upload a soil test or soil photo for personalized recommendations')
      steps.push('Specify your crop type for targeted advice')
      steps.push('Browse all available products in the marketplace')
    } else {
      steps.push('Review the recommended products above')
      steps.push('Check supplier delivery zones and availability')
      steps.push('Place an order or request a quote')
      
      if (!context.soilTests || context.soilTests.length === 0) {
        steps.push('Upload a soil test for more accurate recommendations')
      }
    }

    return steps
  }

  async generateSoilHealthSummary(soilTest: SoilTest): Promise<string> {
    try {
      const response = await anthropic.messages.create({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 500,
        temperature: 0.5,
        system: `You are a soil health expert. Analyze the provided soil test results and provide a clear, actionable summary for the farmer. Focus on:
1. Overall soil health assessment
2. Key strengths and weaknesses
3. Priority improvements needed
4. Recommended organic amendments

Be practical and specific. Use simple language.`,
        messages: [
          {
            role: 'user',
            content: `Please analyze this soil test:
- pH: ${soilTest.ph || 'N/A'}
- Organic Matter: ${soilTest.organic_matter || 'N/A'}%
- Nitrogen: ${soilTest.nitrogen || 'N/A'} ppm
- Phosphorus: ${soilTest.phosphorus || 'N/A'} ppm
- Potassium: ${soilTest.potassium || 'N/A'} ppm
- Test Date: ${soilTest.test_date}
- Location: ${soilTest.location?.field_name || 'N/A'}`
          }
        ]
      })

      return response.content[0].type === 'text' ? response.content[0].text : 'Unable to analyze soil test.'
    } catch (error) {
      console.error('Error generating soil health summary:', error)
      return 'Unable to generate soil health analysis at this time.'
    }
  }

  async generateProductExplanation(product: Product): Promise<string> {
    try {
      const response = await anthropic.messages.create({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 400,
        temperature: 0.5,
        system: `You are an organic agriculture expert. Explain products in simple, practical terms for farmers. Cover:
1. What the product is and how it works
2. Benefits for soil and crops
3. Application methods and timing
4. Expected results and timeline
5. Any precautions or considerations

Be encouraging and educational.`,
        messages: [
          {
            role: 'user',
            content: `Please explain this product to a farmer:
- Name: ${product.name}
- Category: ${product.category}
- Description: ${product.description || 'No description provided'}
- Price: $${product.price_per_unit} per ${product.unit}
- Soil targets: ${JSON.stringify(product.soil_targets || {})}`
          }
        ]
      })

      return response.content[0].type === 'text' ? response.content[0].text : 'Unable to explain product.'
    } catch (error) {
      console.error('Error generating product explanation:', error)
      return 'Unable to generate product explanation at this time.'
    }
  }
}

// Export singleton instance
export const claudeChatbot = ClaudeChatbot.getInstance()
