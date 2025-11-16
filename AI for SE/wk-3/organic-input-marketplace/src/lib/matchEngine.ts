import { supabase, Product, SoilTest } from './supabase'

export interface RecommendationInput {
  soilTestId?: string
  soilPhoto?: string
  cropType?: string
  budget?: number
  location?: {
    lat: number
    lng: number
  }
}

export interface Recommendation {
  product: Product
  score: number
  rationale: string
  expectedImpact: string
  confidence: number
}

export class MatchEngine {
  private static instance: MatchEngine
  private products: Product[] = []
  private suppliers: any[] = []

  static getInstance(): MatchEngine {
    if (!MatchEngine.instance) {
      MatchEngine.instance = new MatchEngine()
    }
    return MatchEngine.instance
  }

  async initialize() {
    // Load products and suppliers
    const { data: productsData } = await supabase
      .from('products')
      .select(`
        *,
        suppliers (
          id,
          verified,
          rating_avg,
          delivery_zones
        )
      `)
      .eq('active', true)

    if (productsData) {
      this.products = productsData
    }

    const { data: suppliersData } = await supabase
      .from('suppliers')
      .select('*')

    if (suppliersData) {
      this.suppliers = suppliersData
    }
  }

  async getRecommendations(input: RecommendationInput): Promise<Recommendation[]> {
    if (this.products.length === 0) {
      await this.initialize()
    }

    let soilData: any = null
    let soilFeatures: any = null

    // Get soil test data if provided
    if (input.soilTestId) {
      const { data: soilTest } = await supabase
        .from('soil_tests')
        .select('*')
        .eq('id', input.soilTestId)
        .single()

      if (soilTest) {
        soilData = soilTest
      }
    }

    // Analyze soil photo if provided
    if (input.soilPhoto) {
      soilFeatures = await this.analyzeSoilPhoto(input.soilPhoto)
    }

    // Filter products based on delivery zones
    const availableProducts = this.products.filter(product => {
      if (!input.location) return true
      return this.isInDeliveryZone(product.suppliers, input.location)
    })

    // Score and rank products
    const scoredProducts = availableProducts.map(product => {
      const score = this.calculateProductScore(product, soilData, soilFeatures, input)
      return {
        product,
        score: score.total,
        rationale: score.rationale,
        expectedImpact: score.expectedImpact,
        confidence: score.confidence
      }
    })

    // Sort by score and return top recommendations
    return scoredProducts
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .filter(rec => rec.score > 0.3) // Only return products with decent match
  }

  private calculateProductScore(
    product: Product,
    soilData: any,
    soilFeatures: any,
    input: RecommendationInput
  ): {
    total: number
    rationale: string
    expectedImpact: string
    confidence: number
  } {
    let score = 0
    const factors: string[] = []
    let confidence = 0.5

    // Soil match score (0-1)
    let soilMatch = 0
    if (soilData) {
      soilMatch = this.calculateSoilMatch(product, soilData)
      factors.push(`Soil compatibility: ${Math.round(soilMatch * 100)}%`)
      confidence += 0.2
    }

    // Soil photo analysis match
    if (soilFeatures) {
      const photoMatch = this.calculatePhotoMatch(product, soilFeatures)
      soilMatch = Math.max(soilMatch, photoMatch)
      factors.push(`Photo analysis match: ${Math.round(photoMatch * 100)}%`)
      confidence += 0.2
    }

    score += soilMatch * 5 // Weight soil match heavily

    // Supplier rating (0-1)
    const supplierRating = (product.suppliers?.rating_avg || 0) / 5
    score += supplierRating * 1
    factors.push(`Supplier rating: ${product.suppliers?.rating_avg?.toFixed(1) || 'N/A'}/5`)

    // Price affordability (0-1)
    if (input.budget && product.price_per_unit) {
      const affordability = Math.min(1, input.budget / (product.price_per_unit * 2)) // Assume 2 units needed
      score += affordability * 2
      factors.push(`Budget fit: ${Math.round(affordability * 100)}%`)
    }

    // Product category relevance
    const categoryBonus = this.getCategoryRelevance(product.category, input.cropType)
    score += categoryBonus * 0.5
    if (categoryBonus > 0) {
      factors.push(`Category relevance: ${product.category}`)
    }

    // Supplier verification bonus
    if (product.suppliers?.verified) {
      score += 0.5
      factors.push('Verified supplier')
    }

    confidence = Math.min(1, confidence)

    const rationale = factors.length > 0 ? factors.join(', ') : 'General recommendation'
    const expectedImpact = this.generateExpectedImpact(product, soilData, soilFeatures)

    return {
      total: Math.min(10, score), // Cap at 10
      rationale,
      expectedImpact,
      confidence
    }
  }

  private calculateSoilMatch(product: Product, soilData: any): number {
    let match = 0
    const soilTargets = product.soil_targets

    if (!soilTargets) return 0.5 // Neutral if no targets specified

    // pH match
    if (soilTargets.ph_range && soilData.ph) {
      const [minPh, maxPh] = soilTargets.ph_range
      if (soilData.ph >= minPh && soilData.ph <= maxPh) {
        match += 0.4
      } else {
        const distance = Math.min(
          Math.abs(soilData.ph - minPh),
          Math.abs(soilData.ph - maxPh)
        )
        match += Math.max(0, 0.4 - distance * 0.1) // Decrease with distance from range
      }
    }

    // Organic matter match
    if (soilTargets.organic_matter_target && soilData.organic_matter !== null) {
      const omTarget = soilTargets.organic_matter_target
      const omCurrent = soilData.organic_matter
      if (omCurrent < omTarget) {
        match += 0.3 // Good for products that increase OM
      }
    }

    // Nutrient needs
    if (soilTargets.nutrients) {
      const nutrients = soilTargets.nutrients
      let nutrientMatch = 0
      
      if (nutrients.n && soilData.nitrogen !== null && soilData.nitrogen < 50) {
        nutrientMatch += 0.1
      }
      if (nutrients.p && soilData.phosphorus !== null && soilData.phosphorus < 20) {
        nutrientMatch += 0.1
      }
      if (nutrients.k && soilData.potassium !== null && soilData.potassium < 150) {
        nutrientMatch += 0.1
      }
      
      match += nutrientMatch
    }

    return Math.min(1, match)
  }

  private calculatePhotoMatch(product: Product, soilFeatures: any): number {
    let match = 0

    // Texture-based matching
    if (soilFeatures.texture) {
      switch (soilFeatures.texture) {
        case 'clay':
          if (product.category === 'compost' || product.name.toLowerCase().includes('compost')) {
            match += 0.3
          }
          break
        case 'sandy':
          if (product.category === 'biofertilizer' || product.name.toLowerCase().includes('organic')) {
            match += 0.3
          }
          break
      }
    }

    // Organic matter level matching
    if (soilFeatures.om_level === 'low' && product.category === 'compost') {
      match += 0.4
    }

    // Issue-based matching
    if (soilFeatures.visible_issues?.length > 0) {
      const issues = soilFeatures.visible_issues
      if (issues.includes('compaction') && product.category === 'tool') {
        match += 0.2
      }
      if (issues.includes('erosion') && product.category === 'biofertilizer') {
        match += 0.2
      }
    }

    return Math.min(1, match)
  }

  private getCategoryRelevance(category: string, cropType?: string): number {
    if (!cropType) return 0.5

    const relevanceMap: { [key: string]: { [key: string]: number } } = {
      'compost': {
        'vegetables': 1.0,
        'fruits': 0.8,
        'grains': 0.6,
        'legumes': 0.9
      },
      'biofertilizer': {
        'legumes': 1.0,
        'grains': 0.8,
        'vegetables': 0.7,
        'fruits': 0.6
      },
      'biopesticide': {
        'vegetables': 0.9,
        'fruits': 0.8,
        'grains': 0.5,
        'legumes': 0.6
      }
    }

    return relevanceMap[category]?.[cropType.toLowerCase()] || 0.5
  }

  private generateExpectedImpact(product: Product, soilData: any, soilFeatures: any): string {
    const impacts: string[] = []

    if (product.category === 'compost') {
      impacts.push('Increase organic matter by 0.5-1.5% in 3-6 months')
      impacts.push('Improve soil structure and water retention')
    }

    if (product.category === 'biofertilizer') {
      if (product.name.toLowerCase().includes('nitrogen')) {
        impacts.push('Provide 20-40 lbs N/acre through biological fixation')
      }
      if (product.name.toLowerCase().includes('phosphorus')) {
        impacts.push('Improve phosphorus availability by 15-25%')
      }
    }

    if (product.category === 'biopesticide') {
      impacts.push('Reduce pest pressure by 60-80%')
      impacts.push('Maintain beneficial insect populations')
    }

    if (soilData && soilData.ph && (soilData.ph < 6 || soilData.ph > 7.5)) {
      impacts.push('Help stabilize soil pH over time')
    }

    return impacts.length > 0 ? impacts.join('; ') : 'Improve overall soil health and crop performance'
  }

  private async analyzeSoilPhoto(photoUrl: string): Promise<any> {
    // Placeholder for soil photo analysis
    // In a real implementation, this would call a vision API or ML model
    
    // For demo purposes, return mock analysis
    return {
      texture: 'loam',
      om_level: 'medium',
      visible_issues: ['slight compaction'],
      confidence: 0.7
    }
  }

  private isInDeliveryZone(suppliers: any, location: { lat: number; lng: number }): boolean {
    if (!suppliers?.delivery_zones) return true // Assume available if no zones specified

    try {
      const zones = suppliers.delivery_zones
      if (zones.type === 'MultiPolygon') {
        for (const polygon of zones.coordinates) {
          if (this.pointInPolygon(location, polygon[0])) {
            return true
          }
        }
      }
    } catch (error) {
      console.error('Error checking delivery zones:', error)
    }

    return false
  }

  private pointInPolygon(point: { lat: number; lng: number }, polygon: number[][]): boolean {
    // Simple point-in-polygon test
    let inside = false
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      if (
        polygon[i][1] > point.lat !== polygon[j][1] > point.lat &&
        point.lng < ((polygon[j][0] - polygon[i][0]) * (point.lat - polygon[i][1])) / (polygon[j][1] - polygon[i][1]) + polygon[i][0]
      ) {
        inside = !inside
      }
    }
    return inside
  }
}

// Export singleton instance
export const matchEngine = MatchEngine.getInstance()
